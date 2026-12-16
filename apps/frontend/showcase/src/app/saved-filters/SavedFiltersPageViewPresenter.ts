// #region Imports

import { computed, inject, Injectable, signal, type Signal } from '@angular/core';
import { onceOn } from '@pixel-brewery/ngpel-core/rx';
import type { ISavedFilter } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { ISavedFilterClose } from './ISavedFilterClose';
import { SAVED_FILTERS } from './SAVED_FILTERS';
import { SavedFilterOverlay } from './SavedFilterOverlay';
import type { SavedFilterPresentation } from './SavedFilterPresentation';
import { TASK_FILTERS } from './TASK_FILTERS';

// #endregion

const SAVED_AT = '2026-03-10T08:00:00.000Z';

const PRESENTATIONS: ReadonlyArray<{ readonly value: SavedFilterPresentation; readonly label: string }> = [
    { value: 'drawer', label: 'Drawer' },
    { value: 'dialog', label: 'Dialog' },
];

/**
 * The state of the saved filters page: the presentation of the overlay, the saved copies and how the overlay closed
 * last.
 */
@Injectable()
export class SavedFiltersPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _overlay = inject(SavedFilterOverlay);
    private readonly _presentation = signal<SavedFilterPresentation>('drawer');
    private readonly _copies = signal<ReadonlyArray<ISavedFilter>>([]);
    private readonly _lastClose = signal<{ readonly reason: string; readonly name?: string } | undefined>(undefined);
    private readonly _filters = computed(() => [...SAVED_FILTERS, ...this._copies()]);
    private readonly _closeReport = computed(() => {
        const close = this._lastClose();
        if (!close) {
            return 'The overlay has not been closed yet.';
        }
        return close.name
            ? `The overlay closed with "${close.reason}" and the name "${close.name}"; the copy was added.`
            : `The overlay closed with "${close.reason}" and no result.`;
    });
    private readonly _selectPresentationCommand = command<SavedFilterPresentation>((presentation) => this._presentation.set(presentation));
    private readonly _removeCopiesCommand = command<void>(() => this._copies.set([]));
    private readonly _saveCopyCommand = command<ISavedFilter>((filter) => this.onExecuteSaveCopyCommand(filter));

    // #endregion

    // #region Properties

    /**
     * The selectable overlay presentations.
     */
    public get presentations(): ReadonlyArray<{ readonly value: SavedFilterPresentation; readonly label: string }> {
        return PRESENTATIONS;
    }

    /**
     * Whether the overlay opens as a drawer or a dialog.
     */
    public get presentation(): Signal<SavedFilterPresentation> {
        return this._presentation.asReadonly();
    }

    /**
     * The sample saved filters followed by the saved copies.
     */
    public get filters(): Signal<ReadonlyArray<ISavedFilter>> {
        return this._filters;
    }

    /**
     * Describes how the overlay closed last.
     */
    public get closeReport(): Signal<string> {
        return this._closeReport;
    }

    /**
     * Chooses whether the overlay opens as a drawer or a dialog.
     */
    public get selectPresentationCommand(): Command<SavedFilterPresentation> {
        return this._selectPresentationCommand;
    }

    /**
     * Removes the copies saved so far.
     */
    public get removeCopiesCommand(): Command<void> {
        return this._removeCopiesCommand;
    }

    /**
     * Opens the overlay for the values of a saved filter and adds a copy when it closes with a name.
     */
    public get saveCopyCommand(): Command<ISavedFilter> {
        return this._saveCopyCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteSaveCopyCommand(filter: ISavedFilter): void {
        onceOn(this._overlay.open(this._presentation(), { filters: TASK_FILTERS, values: filter.values }), (close) => this.onOverlayClosed(close));
    }

    private onOverlayClosed(close: ISavedFilterClose): void {
        const result = close.reason === 'positive' ? close.result : undefined;
        this._lastClose.set({ reason: close.reason, name: result?.name });
        if (!result) {
            return;
        }
        this._copies.update((copies) => [
            ...copies,
            { id: `copy-${copies.length + 1}`, name: result.name, values: result.values, createdAt: SAVED_AT, updatedAt: SAVED_AT },
        ]);
    }

    // #endregion
}
