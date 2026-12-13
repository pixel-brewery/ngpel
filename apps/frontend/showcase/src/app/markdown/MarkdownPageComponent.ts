// #region Imports

import { ChangeDetectionStrategy, Component, computed, ElementRef, signal, viewChild } from '@angular/core';
import { CodeEditorComponent } from '@pixel-brewery/mosaik-elements-angular/components/code-editor';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { MarkdownComponent, MarkdownPreviewDirective } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { MARKDOWN_SAMPLES } from './MARKDOWN_SAMPLES';

// #endregion

const RESOLVED_DOCUMENT = 'guide.md';
const RESOLVED_ROUTE = '/markdown#guide';

/**
 * `ngp-markdown` and the `ngpMarkdownPreview` directive, one section per use case:
 *
 * - a Mosaik code editor whose preview renders through the safe Markdown renderer;
 * - the rendered document with its presets, the inline mode, line breaks, the standard-only dialect and a link resolver;
 * - the standard HTML and the escaped text the component derives from the same source.
 */
@Component({
    selector: 'app-markdown-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        CodeEditorComponent,
        DemoPageComponent,
        DemoSectionComponent,
        MarkdownComponent,
        MarkdownPreviewDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Markdown"
            description="Safe Markdown rendering as semantic Angular DOM. Raw HTML and script links stay inert text; the extended dialect adds callouts, details, cards, buttons, splits, steps and tabs."
        >
            <app-demo-section
                heading="1. Editor with live preview"
                description="The ngpMarkdownPreview directive hands the Mosaik code editor its preview renderer. Edit the source and watch the preview beside it; the preview toggle of the toolbar does the same as the switch."
            >
                <mosaik-segment appDemoControls aria-label="Sample source">
                    @for (sample of samples; track sample.id) {
                        <mosaik-segment-item
                            [label]="sample.label"
                            [value]="sample.id"
                            [isChecked]="sampleId() === sample.id"
                            (checked)="selectSample(sample.id)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch appDemoControls label="Preview" [isChecked]="preview()" (checked)="preview.set(true)" (unchecked)="preview.set(false)" />
                <mosaik-code-editor
                    #editor
                    ngpMarkdownPreview
                    label="Markdown source"
                    language="markdown"
                    [value]="editorValue()"
                    [preview]="preview()"
                    [toolbar]="true"
                    [statusBar]="true"
                    [lineWrapping]="true"
                    [minLines]="12"
                    [maxLines]="24"
                    (input)="syncSource()"
                />
                <mosaik-text [text]="sourceSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Rendered document"
                description="The same source rendered by ngp-markdown. Presets change density and type scale; inline mode keeps only inline content; line breaks turn single newlines into breaks; standard only drops the extended blocks. The link resolver routes guide.md and leaves every other .md link inert."
            >
                <mosaik-segment appDemoControls aria-label="Preset">
                    @for (option of presets; track option) {
                        <mosaik-segment-item [label]="option" [value]="option" [isChecked]="preset() === option" (checked)="preset.set(option)" />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Mode">
                    @for (option of modes; track option) {
                        <mosaik-segment-item [label]="option" [value]="option" [isChecked]="mode() === option" (checked)="mode.set(option)" />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch appDemoControls label="Line breaks" [isChecked]="breaks()" (checked)="breaks.set(true)" (unchecked)="breaks.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Standard only"
                    [isChecked]="sanitize()"
                    (checked)="sanitize.set(true)"
                    (unchecked)="sanitize.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Resolve document links"
                    [isChecked]="resolveLinks()"
                    (checked)="resolveLinks.set(true)"
                    (unchecked)="resolveLinks.set(false)"
                />
                <ngp-markdown
                    #rendered
                    [text]="source()"
                    [preset]="preset()"
                    [mode]="mode()"
                    [breaks]="breaks()"
                    [sanitize]="sanitize()"
                    [linkResolver]="linkResolver()"
                />
                <mosaik-text [text]="linkSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="3. Derived HTML and escaped text"
                description="renderedHtml is the standard HTML of the source for consumers that need markup; safeMarkdownText escapes the source for a text-only binding. renderedHtml follows the line breaks switch above."
            >
                <mosaik-code-editor
                    label="renderedHtml"
                    language="html"
                    [value]="rendered.renderedHtml()"
                    [readonly]="true"
                    [lineWrapping]="true"
                    [foldGutter]="false"
                    [highlightActiveLine]="false"
                    [maxLines]="16"
                />
                <mosaik-text [text]="rendered.safeMarkdownText()" [readonly]="true" [wrap]="true" [maxLines]="6" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class MarkdownPageComponent {
    // #region Fields

    private readonly _editor = viewChild.required<string, ElementRef<HTMLElement & { readonly value?: unknown }>>('editor', { read: ElementRef });

    // #endregion

    // #region Properties

    /**
     * The selectable sample sources.
     */
    protected readonly samples = MARKDOWN_SAMPLES;

    /**
     * The selectable presets of the rendered document.
     */
    protected readonly presets: ReadonlyArray<'article' | 'chat' | 'compact'> = ['article', 'chat', 'compact'];

    /**
     * The selectable render modes of the rendered document.
     */
    protected readonly modes: ReadonlyArray<'document' | 'inline'> = ['document', 'inline'];

    /**
     * The key of the loaded sample.
     */
    protected readonly sampleId = signal(MARKDOWN_SAMPLES[0]?.id ?? '');

    /**
     * The source written into the editor; it changes only when a sample is loaded, so typing keeps the cursor.
     */
    protected readonly editorValue = signal(MARKDOWN_SAMPLES[0]?.source ?? '');

    /**
     * The live source of the editor.
     */
    protected readonly source = signal(MARKDOWN_SAMPLES[0]?.source ?? '');

    /**
     * Whether the editor shows its preview.
     */
    protected readonly preview = signal(true);

    /**
     * The preset of the rendered document.
     */
    protected readonly preset = signal<'article' | 'chat' | 'compact'>('article');

    /**
     * The render mode of the rendered document.
     */
    protected readonly mode = signal<'document' | 'inline'>('document');

    /**
     * Whether single line breaks become explicit breaks.
     */
    protected readonly breaks = signal(false);

    /**
     * Whether the rendered document drops the extended blocks.
     */
    protected readonly sanitize = signal(false);

    /**
     * Whether the rendered document maps its links through the resolver.
     */
    protected readonly resolveLinks = signal(true);

    /**
     * The link resolver of the rendered document: routes one published document, leaves other documents inert and passes
     * web addresses through.
     */
    protected readonly linkResolver = computed(() => (this.resolveLinks() ? resolveLink : null));

    /**
     * Describes the editor source.
     */
    protected readonly sourceSummary = computed(() => {
        const source = this.source();
        return `The editor holds ${source.length} characters on ${source.split('\n').length} lines; the second section renders the same source.`;
    });

    /**
     * Describes what the link resolver does with the sample links.
     */
    protected readonly linkSummary = computed(() =>
        this.resolveLinks()
            ? `linkResolver routes ${RESOLVED_DOCUMENT} to ${RESOLVED_ROUTE} and returns null for draft.md, which renders as plain text.`
            : 'Without a linkResolver every safe destination renders as a link as written.',
    );

    // #endregion

    // #region Methods

    /**
     * Loads a sample source into the editor and the rendered document.
     */
    protected selectSample(id: string): void {
        const sample = MARKDOWN_SAMPLES.find((candidate) => candidate.id === id);
        if (!sample) {
            return;
        }
        this.sampleId.set(sample.id);
        this.editorValue.set(sample.source);
        this.source.set(sample.source);
    }

    /**
     * Takes over the source the person typed into the editor.
     */
    protected syncSource(): void {
        const value = this._editor().nativeElement.value;
        this.source.set(typeof value === 'string' ? value : '');
    }

    // #endregion
}

/**
 * Routes the published guide, keeps other Markdown documents inert and passes every other destination through.
 */
function resolveLink(href: string): string | null {
    if (href === RESOLVED_DOCUMENT) {
        return RESOLVED_ROUTE;
    }
    return href.endsWith('.md') ? null : href;
}
