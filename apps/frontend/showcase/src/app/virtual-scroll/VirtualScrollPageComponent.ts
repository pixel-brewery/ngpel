// #region Imports

import { CdkVirtualForOf, CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { ChangeDetectionStrategy, Component, computed, signal, viewChild } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { DividerComponent } from '@pixel-brewery/mosaik-elements-angular/components/divider';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { DynamicSizeVirtualScrollDirective, DynamicSizeVirtualScrollItemDirective } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import type { IVirtualRow } from './IVirtualRow';
import { VIRTUAL_ROWS } from './VIRTUAL_ROWS';

// #endregion

/**
 * `ngpDynamicSizeVirtualScroll` on a CDK virtual scroll viewport with `ngpDynamicSizeVirtualScrollItem` rows, one section
 * per use case:
 *
 * - one thousand rows of different heights, the estimate used before a row is measured and the overscan buffer;
 * - rows that change height after they were measured, a reordered collection with the same keys and scrolling to a row.
 */
@Component({
    selector: 'app-virtual-scroll-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CdkVirtualForOf,
        CdkVirtualScrollViewport,
        DemoPageComponent,
        DemoSectionComponent,
        DividerComponent,
        DynamicSizeVirtualScrollDirective,
        DynamicSizeVirtualScrollItemDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Dynamic size virtual scroll"
            description="A CDK virtual scroll strategy for rows of unknown, changing height. Rows are measured by their stable key after rendering; rows not seen yet count with the estimated size."
        >
            <app-demo-section
                heading="1. Rows of different heights"
                description="Only the rows in view and in the overscan buffer exist in the page. The estimated size is used for rows that were never rendered; the buffer is the distance in pixels rendered above and below the viewport."
            >
                <mosaik-segment appDemoControls aria-label="Row count">
                    @for (option of rowCounts; track option) {
                        <mosaik-segment-item
                            [label]="option + ' rows'"
                            [value]="'' + option"
                            [isChecked]="rowCount() === option"
                            (checked)="rowCount.set(option)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Estimated row size">
                    @for (option of estimates; track option) {
                        <mosaik-segment-item
                            [label]="'Estimate ' + option + ' px'"
                            [value]="'' + option"
                            [isChecked]="estimate() === option"
                            (checked)="estimate.set(option)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Buffer">
                    @for (option of buffers; track option) {
                        <mosaik-segment-item
                            [label]="'Buffer ' + option + ' px'"
                            [value]="'' + option"
                            [isChecked]="buffer() === option"
                            (checked)="buffer.set(option)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Show details"
                    [isChecked]="expanded()"
                    (checked)="expanded.set(true)"
                    (unchecked)="expanded.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Reverse order"
                    [isChecked]="reversed()"
                    (checked)="reversed.set(true)"
                    (unchecked)="reversed.set(false)"
                />
                <cdk-virtual-scroll-viewport
                    class="h-[28rem] w-full"
                    [ngpDynamicSizeVirtualScroll]="keys()"
                    [ngpDynamicSizeVirtualScrollEstimatedItemSize]="estimate()"
                    [ngpDynamicSizeVirtualScrollBufferSize]="buffer()"
                    (scrolledIndexChange)="firstVisibleIndex.set($event)"
                >
                    <div
                        *cdkVirtualFor="let row of rows(); trackBy: trackByKey; let index = index"
                        class="flex min-w-0 flex-col gap-1 px-2 pt-3"
                        [ngpDynamicSizeVirtualScrollItem]="row.key"
                        [ngpDynamicSizeVirtualScrollIndex]="index"
                    >
                        <div class="flex min-w-0 items-baseline justify-between gap-3">
                            <mosaik-text [text]="'#' + row.number + ' ' + row.title" [truncate]="true" />
                            <mosaik-text [text]="row.author" [readonly]="true" />
                        </div>
                        @for (paragraph of row.paragraphs; track $index) {
                            <mosaik-text [text]="paragraph" [wrap]="true" [readonly]="true" />
                        }
                        @if (expanded()) {
                            <mosaik-text [text]="row.details" [wrap]="true" />
                        }
                        <mosaik-divider class="pt-2" />
                    </div>
                </cdk-virtual-scroll-viewport>
                <mosaik-text [text]="positionSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Scroll to a row"
                description="The viewport asks the strategy for the offset of a row: measured rows contribute their real height, the others the estimate. Jump far ahead and back; the target row lands at the top."
            >
                <div class="flex min-w-0 flex-wrap gap-3">
                    <mosaik-button label="First row" icon="arrow-up" appearance="soft" (click)="scrollTo(0)" />
                    <mosaik-button label="Row 250" appearance="soft" (click)="scrollTo(249)" />
                    <mosaik-button label="Middle" appearance="soft" (click)="scrollTo(middleIndex())" />
                    <mosaik-button label="Last row" icon="arrow-down" appearance="soft" (click)="scrollTo(rows().length - 1)" />
                </div>
                <mosaik-text [text]="scrollSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class VirtualScrollPageComponent {
    // #region Fields

    private readonly _viewport = viewChild.required(CdkVirtualScrollViewport);
    private readonly _lastTarget = signal<number | undefined>(undefined);

    // #endregion

    // #region Properties

    /**
     * The selectable numbers of rows.
     */
    protected readonly rowCounts: ReadonlyArray<number> = [1000, 100, 10];

    /**
     * The selectable estimated row sizes in pixels.
     */
    protected readonly estimates: ReadonlyArray<number> = [48, 120, 240];

    /**
     * The selectable overscan buffers in pixels.
     */
    protected readonly buffers: ReadonlyArray<number> = [200, 720];

    /**
     * How many of the generated rows the viewport holds.
     */
    protected readonly rowCount = signal(1000);

    /**
     * The size counted for rows that were not measured yet.
     */
    protected readonly estimate = signal(120);

    /**
     * The overscan rendered above and below the viewport.
     */
    protected readonly buffer = signal(720);

    /**
     * Whether every row shows its extra paragraph.
     */
    protected readonly expanded = signal(false);

    /**
     * Whether the rows are listed from the last to the first.
     */
    protected readonly reversed = signal(false);

    /**
     * The index of the first visible row the viewport reported.
     */
    protected readonly firstVisibleIndex = signal(0);

    /**
     * The rows in the viewport.
     */
    protected readonly rows = computed<ReadonlyArray<IVirtualRow>>(() => {
        const rows = VIRTUAL_ROWS.slice(0, this.rowCount());
        return this.reversed() ? [...rows].reverse() : rows;
    });

    /**
     * The keys of the rows, in the order of the rows.
     */
    protected readonly keys = computed(() => this.rows().map((row) => row.key));

    /**
     * The index of the middle row.
     */
    protected readonly middleIndex = computed(() => Math.floor(this.rows().length / 2));

    /**
     * Describes the first visible row.
     */
    protected readonly positionSummary = computed(() => {
        const row = this.rows()[this.firstVisibleIndex()];
        return row
            ? `scrolledIndexChange reported index ${this.firstVisibleIndex()}: row #${row.number} (key ${row.key}) of ${this.rows().length}.`
            : 'scrolledIndexChange has not reported a row yet.';
    });

    /**
     * Describes the last scroll request.
     */
    protected readonly scrollSummary = computed(() => {
        const target = this._lastTarget();
        const row = target === undefined ? undefined : this.rows()[target];
        return row ? `scrollToIndex(${target}) requested row #${row.number}.` : 'Choose a row to scroll to.';
    });

    // #endregion

    // #region Methods

    /**
     * Identifies a row by its stable key.
     */
    protected trackByKey(_index: number, row: IVirtualRow): string {
        return row.key;
    }

    /**
     * Scrolls the viewport so a row is at its top.
     */
    protected scrollTo(index: number): void {
        const target = Math.max(0, Math.min(index, this.rows().length - 1));
        this._lastTarget.set(target);
        this._viewport().scrollToIndex(target);
    }

    // #endregion
}
