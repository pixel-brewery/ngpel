// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IMarkdownSample } from './IMarkdownSample';
import { MARKDOWN_SAMPLES } from './MARKDOWN_SAMPLES';

// #endregion

type MarkdownPreset = 'article' | 'chat' | 'compact';
type MarkdownMode = 'document' | 'inline';
type LinkResolver = (href: string) => string | null;

const RESOLVED_DOCUMENT = 'guide.md';
const RESOLVED_ROUTE = '/markdown#guide';
const PRESETS: ReadonlyArray<MarkdownPreset> = ['article', 'chat', 'compact'];
const MODES: ReadonlyArray<MarkdownMode> = ['document', 'inline'];

/**
 * The state of the Markdown page: the editor source, the options of the rendered document and its link resolver.
 */
@Injectable()
export class MarkdownPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _sampleId = signal(MARKDOWN_SAMPLES[0]?.id ?? '');
    private readonly _editorValue = signal(MARKDOWN_SAMPLES[0]?.source ?? '');
    private readonly _source = signal(MARKDOWN_SAMPLES[0]?.source ?? '');
    private readonly _preview = signal(true);
    private readonly _preset = signal<MarkdownPreset>('article');
    private readonly _mode = signal<MarkdownMode>('document');
    private readonly _breaks = signal(false);
    private readonly _sanitize = signal(false);
    private readonly _resolveLinks = signal(true);
    private readonly _linkResolver = computed<LinkResolver | null>(() => (this._resolveLinks() ? resolveLink : null));
    private readonly _sourceSummary = computed(() => {
        const source = this._source();
        return `The editor holds ${source.length} characters on ${source.split('\n').length} lines; the second section renders the same source.`;
    });
    private readonly _linkSummary = computed(() =>
        this._resolveLinks()
            ? `linkResolver routes ${RESOLVED_DOCUMENT} to ${RESOLVED_ROUTE} and returns null for draft.md, which renders as plain text.`
            : 'Without a linkResolver every safe destination renders as a link as written.',
    );
    private readonly _selectSampleCommand = command<string>((id) => this.onExecuteSelectSampleCommand(id));
    private readonly _changeSourceCommand = command<string>((source) => this._source.set(source));
    private readonly _setPreviewCommand = command<boolean>((preview) => this._preview.set(preview));
    private readonly _selectPresetCommand = command<MarkdownPreset>((preset) => this._preset.set(preset));
    private readonly _selectModeCommand = command<MarkdownMode>((mode) => this._mode.set(mode));
    private readonly _setBreaksCommand = command<boolean>((breaks) => this._breaks.set(breaks));
    private readonly _setSanitizeCommand = command<boolean>((sanitize) => this._sanitize.set(sanitize));
    private readonly _setResolveLinksCommand = command<boolean>((resolveLinks) => this._resolveLinks.set(resolveLinks));

    // #endregion

    // #region Properties

    /**
     * The selectable sample sources.
     */
    public get samples(): ReadonlyArray<IMarkdownSample> {
        return MARKDOWN_SAMPLES;
    }

    /**
     * The selectable presets of the rendered document.
     */
    public get presets(): ReadonlyArray<MarkdownPreset> {
        return PRESETS;
    }

    /**
     * The selectable render modes of the rendered document.
     */
    public get modes(): ReadonlyArray<MarkdownMode> {
        return MODES;
    }

    /**
     * The key of the loaded sample.
     */
    public get sampleId(): Signal<string> {
        return this._sampleId.asReadonly();
    }

    /**
     * The source written into the editor; it changes only when a sample is loaded, so typing keeps the cursor.
     */
    public get editorValue(): Signal<string> {
        return this._editorValue.asReadonly();
    }

    /**
     * The live source of the editor.
     */
    public get source(): Signal<string> {
        return this._source.asReadonly();
    }

    /**
     * Whether the editor shows its preview.
     */
    public get preview(): Signal<boolean> {
        return this._preview.asReadonly();
    }

    /**
     * The preset of the rendered document.
     */
    public get preset(): Signal<MarkdownPreset> {
        return this._preset.asReadonly();
    }

    /**
     * The render mode of the rendered document.
     */
    public get mode(): Signal<MarkdownMode> {
        return this._mode.asReadonly();
    }

    /**
     * Whether single line breaks become explicit breaks.
     */
    public get breaks(): Signal<boolean> {
        return this._breaks.asReadonly();
    }

    /**
     * Whether the rendered document drops the extended blocks.
     */
    public get sanitize(): Signal<boolean> {
        return this._sanitize.asReadonly();
    }

    /**
     * Whether the rendered document maps its links through the resolver.
     */
    public get resolveLinks(): Signal<boolean> {
        return this._resolveLinks.asReadonly();
    }

    /**
     * The link resolver of the rendered document: routes one published document, leaves other documents inert and passes
     * web addresses through.
     */
    public get linkResolver(): Signal<LinkResolver | null> {
        return this._linkResolver;
    }

    /**
     * Describes the editor source.
     */
    public get sourceSummary(): Signal<string> {
        return this._sourceSummary;
    }

    /**
     * Describes what the link resolver does with the sample links.
     */
    public get linkSummary(): Signal<string> {
        return this._linkSummary;
    }

    /**
     * Loads a sample source into the editor and the rendered document.
     */
    public get selectSampleCommand(): Command<string> {
        return this._selectSampleCommand;
    }

    /**
     * Takes over the source the person typed into the editor.
     */
    public get changeSourceCommand(): Command<string> {
        return this._changeSourceCommand;
    }

    /**
     * Shows or hides the preview of the editor.
     */
    public get setPreviewCommand(): Command<boolean> {
        return this._setPreviewCommand;
    }

    /**
     * Chooses the preset of the rendered document.
     */
    public get selectPresetCommand(): Command<MarkdownPreset> {
        return this._selectPresetCommand;
    }

    /**
     * Chooses the render mode of the rendered document.
     */
    public get selectModeCommand(): Command<MarkdownMode> {
        return this._selectModeCommand;
    }

    /**
     * Turns single line breaks into explicit breaks or not.
     */
    public get setBreaksCommand(): Command<boolean> {
        return this._setBreaksCommand;
    }

    /**
     * Drops the extended blocks or keeps them.
     */
    public get setSanitizeCommand(): Command<boolean> {
        return this._setSanitizeCommand;
    }

    /**
     * Maps the links of the rendered document through the resolver or not.
     */
    public get setResolveLinksCommand(): Command<boolean> {
        return this._setResolveLinksCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteSelectSampleCommand(id: string): void {
        const sample = MARKDOWN_SAMPLES.find((candidate) => candidate.id === id);
        if (!sample) {
            return;
        }
        this._sampleId.set(sample.id);
        this._editorValue.set(sample.source);
        this._source.set(sample.source);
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
