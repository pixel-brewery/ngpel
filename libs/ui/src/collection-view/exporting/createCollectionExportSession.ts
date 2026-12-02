// #region Imports

import { computed, signal, type Signal, type WritableSignal } from '@angular/core';
import type { CollectionExportFormat } from './CollectionExportFormat';
import type { ICollectionExportColumn } from './ICollectionExportColumn';
import type { ICollectionExportRequest } from './ICollectionExportRequest';
import type { ICollectionExportResult } from './ICollectionExportResult';
import type { ICollectionExportSession } from './ICollectionExportSession';

// #endregion

const DEFAULT_FORMATS: ReadonlyArray<CollectionExportFormat> = ['xlsx', 'csv', 'ods'];

class CollectionExportSession<TFormat extends string> implements ICollectionExportSession<TFormat> {
    // #region Fields

    public readonly columns: ReadonlyArray<ICollectionExportColumn>;
    public readonly formats: ReadonlyArray<TFormat>;
    public readonly recordCount: number | null;
    public readonly selectedColumnKeys: Signal<ReadonlyArray<string>>;
    public readonly selectedFormat: Signal<TFormat>;
    public readonly canSelectAll: Signal<boolean>;
    public readonly canDeselectAll: Signal<boolean>;
    public readonly canConfirm: Signal<boolean>;
    public readonly isSettled: Signal<boolean>;
    public readonly outcome: Promise<ICollectionExportResult<TFormat> | undefined>;
    private readonly _selected = signal<ReadonlySet<string>>(new Set());
    private readonly _format: WritableSignal<TFormat>;
    private readonly _settled = signal(false);
    private _resolve: (result: ICollectionExportResult<TFormat> | undefined) => void = () => undefined;

    // #endregion

    // #region Ctor

    public constructor(request: ICollectionExportRequest<TFormat>) {
        // Only a request without formats falls back to the defaults, and such a request has the default format type.
        this.formats = request.availableFormats ?? (DEFAULT_FORMATS as ReadonlyArray<string> as ReadonlyArray<TFormat>);
        const format = request.defaultFormat !== undefined && this.formats.includes(request.defaultFormat) ? request.defaultFormat : this.formats[0];
        if (format === undefined) {
            throw new Error('A collection export needs at least one format.');
        }

        this.columns = request.columns;
        this.recordCount = request.recordCount === undefined || !Number.isFinite(request.recordCount) ? null : Math.max(0, Math.trunc(request.recordCount));
        this._format = signal<TFormat>(format);
        this._selected.set(new Set(request.selectedColumnKeys ?? this.columns.map((column) => column.key)));

        this.outcome = new Promise((resolve) => {
            this._resolve = resolve;
        });

        this.selectedColumnKeys = computed(() => this.columns.map((column) => column.key).filter((key) => this._selected().has(key)));
        this.selectedFormat = this._format.asReadonly();
        this.canSelectAll = computed(() => this.selectedColumnKeys().length < this.columns.length);
        this.canDeselectAll = computed(() => this.selectedColumnKeys().length > 0);
        this.canConfirm = computed(() => !this._settled() && this.canDeselectAll());
        this.isSettled = this._settled.asReadonly();
    }

    // #endregion

    // #region Methods

    public setColumnSelected(key: string, selected: boolean): void {
        if (this._settled() || !this.columns.some((column) => column.key === key)) {
            return;
        }

        this._selected.update((keys) => {
            const next = new Set(keys);
            if (selected) {
                next.add(key);
            } else {
                next.delete(key);
            }
            return next;
        });
    }

    public selectAll(): void {
        this.replaceSelection(this.columns.map((column) => column.key));
    }

    public deselectAll(): void {
        this.replaceSelection([]);
    }

    public selectFormat(format: TFormat): void {
        if (!this._settled() && this.formats.includes(format)) {
            this._format.set(format);
        }
    }

    public confirm(): boolean {
        if (!this.canConfirm()) {
            return false;
        }

        this.settle({
            columns: this.columns.filter((column) => this._selected().has(column.key)),
            format: this._format(),
        });
        return true;
    }

    public cancel(): void {
        if (!this._settled()) {
            this.settle(undefined);
        }
    }

    private replaceSelection(keys: ReadonlyArray<string>): void {
        if (!this._settled()) {
            this._selected.set(new Set(keys));
        }
    }

    private settle(result: ICollectionExportResult<TFormat> | undefined): void {
        this._settled.set(true);
        this._resolve(result);
    }

    // #endregion
}

/**
 * Creates the state of one export. Use it directly when a view already has a place for the export controls; otherwise
 * open the export through `CollectionExportService`, which hands the session to the surface of the application.
 *
 * @typeParam TFormat - Formats the export offers.
 * @param request - What can be exported.
 * @returns The session.
 * @public
 */
export function createCollectionExportSession<TFormat extends string = CollectionExportFormat>(
    request: ICollectionExportRequest<TFormat>,
): ICollectionExportSession<TFormat> {
    return new CollectionExportSession(request);
}
