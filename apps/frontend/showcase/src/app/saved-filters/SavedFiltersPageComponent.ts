// #region Imports

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DialogService, DrawerService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { onceOn } from '@pixel-brewery/ngpel-core/rx';
import {
    FilterBarMode,
    SavedFilterDrawerComponent,
    type ISavedFilter,
    type ISavedFilterDrawerData,
    type ISavedFilterDrawerResult,
} from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { SAVED_FILTERS } from './SAVED_FILTERS';
import { TASK_FILTERS } from './TASK_FILTERS';

// #endregion

const SAVED_AT = '2026-03-10T08:00:00.000Z';

/**
 * `ngp-saved-filter-drawer` opened on its own, the way the filter bar opens it:
 *
 * - naming and reviewing a filter in a drawer or a dialog, for standard values, nested advanced rules and no values,
 *   with the result the overlay closes with.
 */
@Component({
    selector: 'app-saved-filters-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [ButtonComponent, CardComponent, DemoPageComponent, DemoSectionComponent, SegmentComponent, SegmentItemComponent, TextComponent],
    template: `
        <app-demo-page
            heading="Saved filters"
            description="The overlay in which a person names the current filter and reviews what it contains before saving it. The filter bar opens it for its current values; here it opens for sample saved filters."
        >
            <app-demo-section
                heading="1. Name and review a filter"
                description="Choose Save a copy on a filter. The overlay lists the conditions and requires a name; Save closes it with the name and the values, Cancel without a result. While a name is typed, Escape or a click outside does not close it."
            >
                <mosaik-segment appDemoControls aria-label="Presentation">
                    @for (option of presentations; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="presentation() === option.value"
                            (checked)="presentation.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-button appDemoControls label="Remove saved copies" appearance="plain" (click)="copies.set([])" />
                <div class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                    @for (filter of filters(); track filter.id) {
                        <mosaik-card [header]="filter.name" [subHeader]="describe(filter)">
                            <div slot="actions" class="flex min-w-0 justify-end">
                                <mosaik-button label="Save a copy" icon="save" appearance="outline" (click)="open(filter)" />
                            </div>
                        </mosaik-card>
                    }
                </div>
                <mosaik-text [text]="closeReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class SavedFiltersPageComponent {
    // #region Fields

    private readonly _drawers = inject(DrawerService);
    private readonly _dialogs = inject(DialogService);
    private readonly _lastClose = signal<{ readonly reason: string; readonly name?: string } | undefined>(undefined);

    // #endregion

    // #region Properties

    /**
     * The selectable overlay presentations.
     */
    protected readonly presentations: ReadonlyArray<{ readonly value: 'drawer' | 'dialog'; readonly label: string }> = [
        { value: 'drawer', label: 'Drawer' },
        { value: 'dialog', label: 'Dialog' },
    ];

    /**
     * Whether the overlay opens as a drawer or a dialog.
     */
    protected readonly presentation = signal<'drawer' | 'dialog'>('drawer');

    /**
     * The copies saved through the overlay, oldest first.
     */
    protected readonly copies = signal<ReadonlyArray<ISavedFilter>>([]);

    /**
     * The sample saved filters followed by the saved copies.
     */
    protected readonly filters = computed(() => [...SAVED_FILTERS, ...this.copies()]);

    /**
     * Describes how the overlay closed last.
     */
    protected readonly closeReport = computed(() => {
        const close = this._lastClose();
        if (!close) {
            return 'The overlay has not been closed yet.';
        }
        return close.name
            ? `The overlay closed with "${close.reason}" and the name "${close.name}"; the copy was added.`
            : `The overlay closed with "${close.reason}" and no result.`;
    });

    // #endregion

    // #region Methods

    /**
     * Describes what a saved filter contains.
     */
    protected describe(filter: ISavedFilter): string {
        if (filter.values['mode'] === FilterBarMode.Advanced) {
            return 'Advanced rules';
        }
        const count = Object.keys(filter.values).length;
        return count === 0 ? 'No conditions' : `${count} ${count === 1 ? 'condition' : 'conditions'}`;
    }

    /**
     * Opens the overlay for the values of a saved filter and adds a copy when it closes with a name.
     */
    protected open(filter: ISavedFilter): void {
        const data: ISavedFilterDrawerData = { filters: TASK_FILTERS, values: filter.values };
        const ref =
            this.presentation() === 'dialog'
                ? this._dialogs.show<ISavedFilterDrawerData, ISavedFilterDrawerResult>(SavedFilterDrawerComponent, {
                      data,
                      hasBackdrop: true,
                      backdropStrategy: 'own',
                      clickOutsideToClose: false,
                      pressEscapeToClose: true,
                      size: { width: '32rem' },
                      maxSize: { width: '100vw', height: '100vh' },
                  })
                : this._drawers.show<ISavedFilterDrawerData, ISavedFilterDrawerResult>(SavedFilterDrawerComponent, {
                      data,
                      size: { width: '32rem', height: 'auto' },
                      maxSize: { width: '96vw', height: '96dvh' },
                  });

        onceOn(ref.closed, (closeResult) => {
            const result = closeResult.reason === 'positive' ? closeResult.result : undefined;
            this._lastClose.set({ reason: closeResult.reason, name: result?.name });
            if (!result) {
                return;
            }
            this.copies.update((copies) => [
                ...copies,
                { id: `copy-${copies.length + 1}`, name: result.name, values: result.values, createdAt: SAVED_AT, updatedAt: SAVED_AT },
            ]);
        });
    }

    // #endregion
}
