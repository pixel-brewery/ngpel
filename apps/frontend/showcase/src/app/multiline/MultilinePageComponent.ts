// #region Imports

import { ChangeDetectionStrategy, Component, ElementRef, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    ExpandableMultilineDirective,
    MatchWidthDirective,
    MultilineExpansionBoundaryDirective,
    type IExpandableMultilineConfiguration,
    type MatchWidthSource,
} from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';

// #endregion

const SAMPLE_STEPS = [
    '1. Open the spring release board.',
    '2. Filter by the label "Design".',
    '3. Drag the first card into the Done column.',
    '4. Reload the page.',
].join('\n');

/**
 * The multi-line and layout directives, one section per use case:
 *
 * - `ngpExpandableMultiline` fields inside an `ngpMultilineExpansionBoundary`;
 * - the same field without a boundary;
 * - `ngpMatchWidth` balancing a toolbar around centered content, with every supported source shape.
 */
@Component({
    selector: 'app-multiline-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        DemoPageComponent,
        DemoSectionComponent,
        ExpandableMultilineDirective,
        MatchWidthDirective,
        MultilineExpansionBoundaryDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextBoxComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Multi-line fields and matched widths"
            description="Letting a multi-line field take over its surrounding panel while someone writes a longer text, and keeping centered content centered between slots of different widths."
        >
            <app-demo-section
                heading="1. Expand inside a boundary"
                description="Hover or focus a field to reveal its expand action in the top corner. The expanded field fills the boundary panel; Escape or the action collapses it, and expanding another field collapses the first one."
            >
                <mosaik-segment appDemoControls aria-label="Boundary height">
                    @for (option of heights; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="height() === option.value"
                            (checked)="height.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-card header="Bug report">
                    <div
                        ngpMultilineExpansionBoundary
                        class="flex min-w-0 flex-col gap-4 p-1"
                        [class.h-96]="height() === 'compact'"
                        [class.h-[36rem]]="height() === 'tall'"
                    >
                        <mosaik-textbox
                            #summaryField="ngpExpandableMultiline"
                            label="Summary"
                            [ngpExpandableMultiline]="summaryLabels"
                            [multiline]="true"
                            [multilineRows]="2"
                            value="Cards jump back after a reload."
                        />
                        <mosaik-textbox
                            #stepsField="ngpExpandableMultiline"
                            label="Steps to reproduce"
                            [ngpExpandableMultiline]="stepsLabels"
                            [multiline]="true"
                            [multilineRows]="4"
                            [value]="sampleSteps"
                        />
                        <mosaik-textbox
                            #expectedField="ngpExpandableMultiline"
                            label="Expected result"
                            [ngpExpandableMultiline]="expectedLabels"
                            [multiline]="true"
                            [multilineRows]="2"
                        />
                    </div>
                </mosaik-card>
                <mosaik-text
                    [text]="
                        summaryField.isExpanded()
                            ? 'The summary is expanded.'
                            : stepsField.isExpanded()
                              ? 'The steps to reproduce are expanded.'
                              : expectedField.isExpanded()
                                ? 'The expected result is expanded.'
                                : 'No field is expanded.'
                    "
                    [readonly]="true"
                />
            </app-demo-section>

            <app-demo-section
                heading="2. Without a boundary"
                description="Outside an ngpMultilineExpansionBoundary the directive adds no expand action: the field stays an ordinary multi-line text box."
            >
                <mosaik-textbox
                    class="max-w-lg"
                    label="Comment"
                    placeholder="No expand action appears here"
                    [ngpExpandableMultiline]="commentLabels"
                    [multiline]="true"
                    [multilineRows]="3"
                />
            </app-demo-section>

            <app-demo-section
                heading="3. Matched width"
                description="The trailing slot matches the width of the leading slot, so the view switcher stays in the middle of the toolbar. Lengthen the leading slot and the trailing slot follows; choose how the source is passed, or none to drop the match."
            >
                <mosaik-segment appDemoControls aria-label="Source">
                    @for (option of sourceShapes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="sourceShape() === option.value"
                            (checked)="sourceShape.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Long project title"
                    [isChecked]="longTitle()"
                    (checked)="longTitle.set(true)"
                    (unchecked)="longTitle.set(false)"
                />
                <mosaik-card>
                    <div class="flex min-w-0 items-center gap-3 p-2">
                        <div #leading class="flex min-w-0 shrink-0 items-center gap-2">
                            <mosaik-button icon="arrow-left" appearance="plain" aria-label="Back" />
                            <mosaik-text [text]="longTitle() ? 'Spring release · Design review board' : 'Spring release'" />
                        </div>
                        <div class="flex min-w-0 flex-1 justify-center">
                            <mosaik-segment aria-label="View">
                                @for (view of views; track view) {
                                    <mosaik-segment-item [label]="view" [value]="view" [isChecked]="activeView() === view" (checked)="activeView.set(view)" />
                                }
                            </mosaik-segment>
                        </div>
                        <div class="flex min-w-0 shrink-0 justify-end" [ngpMatchWidth]="widthSource(leading)">
                            <mosaik-button icon="settings" appearance="plain" aria-label="Settings" />
                        </div>
                    </div>
                </mosaik-card>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class MultilinePageComponent {
    // #region Fields

    private _leadingRef: ElementRef<HTMLElement> | null = null;
    private _leadingHolder: { readonly elementRef: ElementRef<HTMLElement> } | null = null;

    // #endregion

    // #region Properties

    /**
     * The selectable boundary heights.
     */
    protected readonly heights: ReadonlyArray<{ readonly value: 'compact' | 'tall'; readonly label: string }> = [
        { value: 'compact', label: 'Compact panel' },
        { value: 'tall', label: 'Tall panel' },
    ];

    /**
     * The height of the boundary panel.
     */
    protected readonly height = signal<'compact' | 'tall'>('compact');

    /**
     * The prefilled steps of the second field.
     */
    protected readonly sampleSteps = SAMPLE_STEPS;

    /**
     * The action labels of the summary field.
     */
    protected readonly summaryLabels: IExpandableMultilineConfiguration = { expandLabel: 'Expand the summary', collapseLabel: 'Collapse the summary' };

    /**
     * The action labels of the steps field.
     */
    protected readonly stepsLabels: IExpandableMultilineConfiguration = { expandLabel: 'Expand the steps', collapseLabel: 'Collapse the steps' };

    /**
     * The action labels of the expected result field.
     */
    protected readonly expectedLabels: IExpandableMultilineConfiguration = {
        expandLabel: 'Expand the expected result',
        collapseLabel: 'Collapse the expected result',
    };

    /**
     * The action labels of the field without a boundary.
     */
    protected readonly commentLabels: IExpandableMultilineConfiguration = { expandLabel: 'Expand the comment', collapseLabel: 'Collapse the comment' };

    /**
     * The selectable shapes in which the width source is passed.
     */
    protected readonly sourceShapes: ReadonlyArray<{ readonly value: 'element' | 'element-ref' | 'component' | 'none'; readonly label: string }> = [
        { value: 'element', label: 'Element' },
        { value: 'element-ref', label: 'ElementRef' },
        { value: 'component', label: 'Object with elementRef' },
        { value: 'none', label: 'None' },
    ];

    /**
     * How the width source is passed.
     */
    protected readonly sourceShape = signal<'element' | 'element-ref' | 'component' | 'none'>('element');

    /**
     * Whether the leading slot shows a long title.
     */
    protected readonly longTitle = signal(false);

    /**
     * The views of the toolbar switcher.
     */
    protected readonly views: ReadonlyArray<string> = ['Board', 'List', 'Timeline'];

    /**
     * The active view of the toolbar switcher.
     */
    protected readonly activeView = signal('Board');

    // #endregion

    // #region Methods

    /**
     * Passes the leading slot to the trailing slot in the chosen shape.
     */
    protected widthSource(leading: HTMLElement): MatchWidthSource {
        if (this._leadingRef?.nativeElement !== leading) {
            const elementRef = new ElementRef(leading);
            this._leadingRef = elementRef;
            this._leadingHolder = { elementRef };
        }
        switch (this.sourceShape()) {
            case 'element':
                return leading;
            case 'element-ref':
                return this._leadingRef;
            case 'component':
                return this._leadingHolder;
            default:
                return null;
        }
    }

    // #endregion
}
