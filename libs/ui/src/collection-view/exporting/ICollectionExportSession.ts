// #region Imports

import type { Signal } from '@angular/core';
import type { CollectionExportFormat } from './CollectionExportFormat';
import type { ICollectionExportColumn } from './ICollectionExportColumn';
import type { ICollectionExportResult } from './ICollectionExportResult';

// #endregion

/**
 * The state of one export between its request and its outcome, without any user interface.
 *
 * A surface binds its controls to the signals and reports the choices of the user through the methods. The session
 * ends once, with {@link confirm} or {@link cancel}; calls after that have no effect.
 *
 * @typeParam TFormat - Formats the export offers.
 * @public
 */
export interface ICollectionExportSession<TFormat extends string = CollectionExportFormat> {
    /** All exportable columns in the order of the request. */
    readonly columns: ReadonlyArray<ICollectionExportColumn>;

    /** Formats the user can choose from. */
    readonly formats: ReadonlyArray<TFormat>;

    /** Number of records that will be exported, or `null` when it is not known. */
    readonly recordCount: number | null;

    /** Keys of the selected columns in the order of the request. */
    readonly selectedColumnKeys: Signal<ReadonlyArray<string>>;

    /** Selected format. */
    readonly selectedFormat: Signal<TFormat>;

    /** Whether at least one column is not selected yet. */
    readonly canSelectAll: Signal<boolean>;

    /** Whether at least one column is selected. */
    readonly canDeselectAll: Signal<boolean>;

    /** Whether the current choice can be exported: it has at least one column and the session has not ended. */
    readonly canConfirm: Signal<boolean>;

    /** Whether the session has ended. */
    readonly isSettled: Signal<boolean>;

    /** Resolves with the confirmed choice, or with `undefined` when the export is cancelled. */
    readonly outcome: Promise<ICollectionExportResult<TFormat> | undefined>;

    /** Selects or deselects a column. Unknown keys are ignored. */
    setColumnSelected(key: string, selected: boolean): void;

    /** Selects every column. */
    selectAll(): void;

    /** Deselects every column. */
    deselectAll(): void;

    /** Chooses a format. A format that is not offered is ignored. */
    selectFormat(format: TFormat): void;

    /**
     * Ends the session with the current choice.
     *
     * @returns Whether the choice was confirmed. `false` keeps the session open, so the surface can explain why.
     */
    confirm(): boolean;

    /** Ends the session without a choice. */
    cancel(): void;
}
