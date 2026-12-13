// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CodeEditorComponent } from '@pixel-brewery/mosaik-elements-angular/components/code-editor';
import { FilterBarComponent, type FilterValues } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { ISSUE_FILTERS } from './ISSUE_FILTERS';

// #endregion

/**
 * `ngp-filter-bar` with one filter of every type, one section per use case:
 *
 * - the standard fields and the expert rule builder, with the value the bar emits;
 * - a bar restricted to the standard fields.
 */
@Component({
    selector: 'app-filter-bar-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CodeEditorComponent, DemoPageComponent, DemoSectionComponent, FilterBarComponent],
    template: `
        <app-demo-page
            heading="Filter bar"
            description="Filters a collection by key/value fields or, in advanced mode, by nested rules. The host declares the filters and receives the values through filterChange."
        >
            <app-demo-section
                heading="1. Standard and expert filters"
                description="Fill in some fields or switch to Expert and combine rules. The code view beside the bar shows the value of the last filterChange."
            >
                <div class="flex min-w-0 flex-wrap items-start gap-6">
                    <ngp-filter-bar [filters]="filters" (filterChange)="advancedValue.set($event)" />
                    <mosaik-code-editor
                        class="min-w-[16rem] flex-1"
                        label="Last filterChange value"
                        language="json"
                        [value]="advancedJson()"
                        [readonly]="true"
                        [lineNumbers]="false"
                        [foldGutter]="false"
                        [highlightActiveLine]="false"
                    />
                </div>
            </app-demo-section>

            <app-demo-section
                heading="2. Standard filters only"
                description="With advancedModeEnabled set to false the Standard/Expert selector disappears and the bar emits key/value pairs only."
            >
                <div class="flex min-w-0 flex-wrap items-start gap-6">
                    <ngp-filter-bar [filters]="filters" [advancedModeEnabled]="false" (filterChange)="standardValue.set($event)" />
                    <mosaik-code-editor
                        class="min-w-[16rem] flex-1"
                        label="Last filterChange value"
                        language="json"
                        [value]="standardJson()"
                        [readonly]="true"
                        [lineNumbers]="false"
                        [foldGutter]="false"
                        [highlightActiveLine]="false"
                    />
                </div>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class FilterBarPageComponent {
    // #region Properties

    /**
     * The filters of both bars.
     */
    protected readonly filters = ISSUE_FILTERS;

    /**
     * The last value of the first bar.
     */
    protected readonly advancedValue = signal<FilterValues | undefined>(undefined);

    /**
     * The last value of the second bar.
     */
    protected readonly standardValue = signal<FilterValues | undefined>(undefined);

    /**
     * The last value of the first bar as JSON.
     */
    protected readonly advancedJson = computed(() => toJson(this.advancedValue()));

    /**
     * The last value of the second bar as JSON.
     */
    protected readonly standardJson = computed(() => toJson(this.standardValue()));

    // #endregion
}

function toJson(value: FilterValues | undefined): string {
    return value === undefined ? 'null' : JSON.stringify(value, null, 4);
}
