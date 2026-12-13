// #region Imports

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import {
    ContentAnchorDirective,
    ContentFragmentLinkDirective,
    ContentIndicatorNavigationComponent,
    ContentNavigationContext,
    ContentTableOfContentsComponent,
    type IContentNavigationItem,
} from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { ARTICLE_SECTIONS } from './ARTICLE_SECTIONS';

// #endregion

type Orientation = 'horizontal' | 'vertical';

/**
 * In-page content navigation over one sample article, one section per use case:
 *
 * - the headings registered with `ngpContentAnchor`, outlined by `ngp-content-table-of-contents` and
 *   `ngp-content-indicator-navigation`, both following the scroll position;
 * - route-preserving `ngpContentFragmentLink` links and the shared `ContentNavigationContext` driven by the page.
 */
@Component({
    selector: 'app-content-navigation-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        ContentAnchorDirective,
        ContentFragmentLinkDirective,
        ContentIndicatorNavigationComponent,
        ContentTableOfContentsComponent,
        DemoPageComponent,
        DemoSectionComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        TypographyDirective,
    ],
    providers: [ContentNavigationContext],
    template: `
        <app-demo-page
            heading="Content navigation"
            description="Headings of a long text register as destinations; a table of contents and a compact position indicator list them and mark the one at the top of the scrolled area. The page provides one ContentNavigationContext that all of them share."
        >
            <app-demo-section
                heading="1. Outline and position indicator"
                description="Scroll the article: the table of contents and the indicator follow the heading at the top. Click an entry of either to jump to it; hover a mark of the indicator for its label. Adding the appendix registers one more destination at runtime."
            >
                <mosaik-segment appDemoControls aria-label="Table of contents orientation">
                    @for (option of orientations; track option.value) {
                        <mosaik-segment-item
                            [label]="'Contents ' + option.label"
                            [value]="option.value"
                            [isChecked]="tocOrientation() === option.value"
                            (checked)="tocOrientation.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Indicator orientation">
                    @for (option of orientations; track option.value) {
                        <mosaik-segment-item
                            [label]="'Indicator ' + option.label"
                            [value]="option.value"
                            [isChecked]="indicatorOrientation() === option.value"
                            (checked)="indicatorOrientation.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Appendix"
                    [isChecked]="appendix()"
                    (checked)="appendix.set(true)"
                    (unchecked)="appendix.set(false)"
                />
                <mosaik-card class="block min-w-0">
                    <div class="flex min-w-0 gap-6 p-2" [class.flex-col]="tocOrientation() === 'horizontal'">
                        <ngp-content-table-of-contents
                            class="min-w-0 shrink-0"
                            [class.w-[220px]]="tocOrientation() === 'vertical'"
                            label="On this page"
                            [orientation]="tocOrientation()"
                        />
                        <div class="flex min-w-0 flex-1 gap-4" [class.flex-col]="indicatorOrientation() === 'horizontal'">
                            <div class="flex h-[460px] min-w-0 flex-1 flex-col gap-8 overflow-y-auto pr-2">
                                @for (section of sections; track section.anchor.id) {
                                    <section class="flex min-w-0 flex-col gap-3" [ngpContentAnchor]="section.anchor">
                                        <mosaik-text
                                            [mosaikTypography]="section.anchor.level === 1 ? 'headline6' : 'subtitle1'"
                                            [text]="section.anchor.label"
                                            [wrap]="true"
                                        />
                                        @for (paragraph of section.paragraphs; track $index) {
                                            <mosaik-text [text]="paragraph" [wrap]="true" />
                                        }
                                        @if (section.seeAlso; as target) {
                                            <a [ngpContentFragmentLink]="target">{{ 'See also: ' + labelOf(target) }}</a>
                                        }
                                    </section>
                                }
                                @if (appendix()) {
                                    <section class="flex min-w-0 flex-col gap-3" [ngpContentAnchor]="appendixAnchor">
                                        <mosaik-text mosaikTypography="headline6" [text]="appendixAnchor.label" [wrap]="true" />
                                        <mosaik-text text="Schedule: Katherine Johnson. Export review: Margaret Hamilton." [wrap]="true" />
                                        <mosaik-text text="Testing: Grace Hopper. Measurements: Alan Turing. Announcement: Ada Lovelace." [wrap]="true" />
                                    </section>
                                }
                            </div>
                            <ngp-content-indicator-navigation
                                class="shrink-0 self-center"
                                [class.order-first]="indicatorOrientation() === 'horizontal'"
                                label="Article sections"
                                itemTestIdPrefix="article-section"
                                [orientation]="indicatorOrientation()"
                            />
                        </div>
                    </div>
                </mosaik-card>
                <mosaik-text [text]="activeReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Fragment links and the shared context"
                description="These links keep the current route and only replace the fragment, so the browser scrolls the article while the outline marks the destination at once. The buttons call the context directly: navigate scrolls through the anchor, activate only marks the entry."
            >
                <div class="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2">
                    @for (section of sections; track section.anchor.id) {
                        <a [ngpContentFragmentLink]="section.anchor.id">{{ section.anchor.label }}</a>
                    }
                </div>
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <mosaik-button label="navigate('testing')" appearance="outline" (click)="context.navigate('testing')" />
                    <mosaik-button label="activate('rollout')" appearance="outline" (click)="context.activate('rollout')" />
                    <mosaik-button label="navigate('unknown')" appearance="plain" (click)="context.navigate('unknown')" />
                </div>
                <mosaik-text [text]="activeReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class ContentNavigationPageComponent {
    // #region Fields

    private readonly _labels = new Map(ARTICLE_SECTIONS.map((section) => [section.anchor.id, section.anchor.label]));

    // #endregion

    // #region Properties

    /**
     * The content navigation the page provides to its anchors, links and outlines.
     */
    protected readonly context = inject(ContentNavigationContext);

    /**
     * The sections of the sample article.
     */
    protected readonly sections = ARTICLE_SECTIONS;

    /**
     * The destination the appendix registers while it is shown.
     */
    protected readonly appendixAnchor: IContentNavigationItem = { id: 'appendix', label: 'Appendix: contacts', level: 1 };

    /**
     * Whether the appendix is part of the article.
     */
    protected readonly appendix = signal(false);

    /**
     * The orientation of the table of contents.
     */
    protected readonly tocOrientation = signal<Orientation>('vertical');

    /**
     * The orientation of the position indicator.
     */
    protected readonly indicatorOrientation = signal<Orientation>('vertical');

    /**
     * The selectable orientations.
     */
    protected readonly orientations: ReadonlyArray<{ readonly value: Orientation; readonly label: string }> = [
        { value: 'vertical', label: 'vertical' },
        { value: 'horizontal', label: 'horizontal' },
    ];

    /**
     * Describes the destination the context marks and how many destinations are registered.
     */
    protected readonly activeReport = computed(
        () => `activeItemId is ${this.context.activeItemId() ?? 'null'}; ${this.context.items().length} destinations are registered.`,
    );

    // #endregion

    // #region Methods

    /**
     * Resolves the label of a destination of the article.
     *
     * @param id The destination identifier.
     * @returns The label, or the identifier when the destination is unknown.
     */
    protected labelOf(id: string): string {
        return this._labels.get(id) ?? id;
    }

    // #endregion
}
