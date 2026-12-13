// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { MarkdownComponent, PaperSurfaceComponent, ValueMagnitudeDirective } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { METRIC_SAMPLES } from './METRIC_SAMPLES';
import { PAPER_DOCUMENTS } from './PAPER_DOCUMENTS';

// #endregion

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');
const CUSTOM_LABEL = 'Spring release report';

/**
 * `ngp-paper-surface` and the `ngpValueMagnitude` directive, one section per use case:
 *
 * - the paper surface with short and long content in containers of different widths, with the default and a custom
 *   accessible label;
 * - key figures whose text size follows the magnitude of their value, and a value to change step by step;
 * - both together: a report on paper with sized figures.
 */
@Component({
    selector: 'app-surfaces-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        DemoPageComponent,
        DemoSectionComponent,
        MarkdownComponent,
        PaperSurfaceComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        ValueMagnitudeDirective,
    ],
    template: `
        <app-demo-page
            heading="Surfaces and values"
            description="A paper-like surface for documents and a directive that sizes a figure by the magnitude of its value."
        >
            <app-demo-section
                heading="1. Paper surface"
                description="The paper is at most as wide as an A4 page (210 mm), grows with its content and never scrolls inside. Its padding follows the viewport width; resize the window to see it change. Choose the content and the width of the surrounding container."
            >
                <mosaik-segment appDemoControls aria-label="Content">
                    <mosaik-segment-item label="Short memo" value="short" [isChecked]="length() === 'short'" (checked)="length.set('short')" />
                    <mosaik-segment-item label="Long report" value="long" [isChecked]="length() === 'long'" (checked)="length.set('long')" />
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Container width">
                    @for (option of widths; track option) {
                        <mosaik-segment-item [label]="option" [value]="option" [isChecked]="width() === option" (checked)="width.set(option)" />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Custom label"
                    [isChecked]="customLabel()"
                    (checked)="customLabel.set(true)"
                    (unchecked)="customLabel.set(false)"
                />
                <div class="min-w-0" [class.max-w-xs]="width() === 'Narrow'" [class.max-w-xl]="width() === 'Medium'">
                    @if (customLabel()) {
                        <ngp-paper-surface [ariaLabel]="customLabelText">
                            <ngp-markdown [text]="document()" />
                        </ngp-paper-surface>
                    } @else {
                        <ngp-paper-surface>
                            <ngp-markdown [text]="document()" />
                        </ngp-paper-surface>
                    }
                </div>
                <mosaik-text [text]="labelSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Value magnitude"
                description="ngpValueMagnitude scales a mosaik-text logarithmically by the absolute value: 0 renders at 0.875 rem, 999 and beyond at 1.5 rem. Negative values size like their positive counterparts."
            >
                <div class="grid min-w-0 grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                    @for (metric of metrics; track metric.id) {
                        <div class="flex min-w-0 items-baseline justify-between gap-3">
                            <mosaik-text [text]="metric.label" [readonly]="true" [truncate]="true" />
                            <mosaik-text [text]="format(metric.value)" [ngpValueMagnitude]="metric.value" />
                        </div>
                    }
                </div>
            </app-demo-section>

            <app-demo-section
                heading="3. Try a value"
                description="Change the value step by step and watch the size: it grows fast among small numbers and settles once the value reaches the thousands."
            >
                <div appDemoControls class="flex min-w-0 flex-wrap gap-2">
                    @for (step of steps; track step) {
                        <mosaik-button [label]="(step > 0 ? '+' : '') + format(step)" appearance="soft" (click)="add(step)" />
                    }
                    <mosaik-button label="Times ten" appearance="soft" (click)="multiply(10)" />
                    <mosaik-button label="Reset" icon="undo" appearance="plain" (click)="value.set(0)" />
                </div>
                <mosaik-text [text]="format(value())" [ngpValueMagnitude]="value()" />
                <mosaik-text [text]="valueSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="4. Figures on paper"
                description="Both together: the key figures of a report on the paper surface, each sized by its value."
            >
                <ngp-paper-surface ariaLabel="Key figures of the Spring release">
                    <div class="flex min-w-0 flex-col gap-4">
                        <mosaik-text text="Key figures of the Spring release" [wrap]="true" />
                        <div class="grid min-w-0 grid-cols-2 gap-4 md:grid-cols-3">
                            @for (metric of metrics; track metric.id) {
                                <div class="flex min-w-0 flex-col gap-1">
                                    <mosaik-text [text]="format(metric.value)" [ngpValueMagnitude]="metric.value" />
                                    <mosaik-text [text]="metric.label" [readonly]="true" [wrap]="true" />
                                </div>
                            }
                        </div>
                    </div>
                </ngp-paper-surface>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class SurfacesPageComponent {
    // #region Properties

    /**
     * The key figures of the sample report.
     */
    protected readonly metrics = METRIC_SAMPLES;

    /**
     * The selectable widths of the container around the paper.
     */
    protected readonly widths: ReadonlyArray<'Narrow' | 'Medium' | 'Full'> = ['Narrow', 'Medium', 'Full'];

    /**
     * The steps the value buttons add.
     */
    protected readonly steps: ReadonlyArray<number> = [-1000, -10, 10, 1000];

    /**
     * The accessible label of the paper when the custom label is on.
     */
    protected readonly customLabelText = CUSTOM_LABEL;

    /**
     * The length of the document on the paper.
     */
    protected readonly length = signal<'short' | 'long'>('long');

    /**
     * The width of the container around the paper.
     */
    protected readonly width = signal<'Narrow' | 'Medium' | 'Full'>('Full');

    /**
     * Whether the paper gets a custom accessible label.
     */
    protected readonly customLabel = signal(false);

    /**
     * The value of the third section.
     */
    protected readonly value = signal(5);

    /**
     * The document on the paper.
     */
    protected readonly document = computed(() => PAPER_DOCUMENTS[this.length()]);

    /**
     * Describes the accessible label of the paper.
     */
    protected readonly labelSummary = computed(() =>
        this.customLabel()
            ? `The paper is a document region labelled "${CUSTOM_LABEL}" through its ariaLabel input.`
            : 'The paper is a document region with its built-in label "Document".',
    );

    /**
     * Describes the value of the third section.
     */
    protected readonly valueSummary = computed(
        () => `ngpValueMagnitude is ${this.format(this.value())}; its absolute value is ${this.format(Math.abs(this.value()))}.`,
    );

    // #endregion

    // #region Methods

    /**
     * Formats a value with thousands separators.
     */
    protected format(value: number): string {
        return NUMBER_FORMAT.format(value);
    }

    /**
     * Adds a step to the value of the third section.
     */
    protected add(step: number): void {
        this.value.update((value) => value + step);
    }

    /**
     * Multiplies the value of the third section.
     */
    protected multiply(factor: number): void {
        this.value.update((value) => value * factor);
    }

    // #endregion
}
