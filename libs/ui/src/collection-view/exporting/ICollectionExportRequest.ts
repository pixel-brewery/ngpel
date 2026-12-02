// #region Imports

import type { CollectionExportFormat } from './CollectionExportFormat';
import type { ICollectionExportColumn } from './ICollectionExportColumn';

// #endregion

/**
 * Describes what can be exported. A collection view supplies the columns.
 *
 * @typeParam TFormat - Formats the export offers.
 * @public
 */
export interface ICollectionExportRequest<TFormat extends string = CollectionExportFormat> {
    /** All exportable columns with their metadata. */
    readonly columns: ReadonlyArray<ICollectionExportColumn>;

    /** Keys of the columns selected at the start. All columns are selected without them. */
    readonly selectedColumnKeys?: ReadonlyArray<string>;

    /** Number of records that match the current filter, when known. */
    readonly recordCount?: number;

    /**
     * Formats the user can choose from.
     *
     * @default ['xlsx', 'csv', 'ods']
     */
    readonly availableFormats?: ReadonlyArray<TFormat>;

    /** Format selected at the start. The first available one without it. */
    readonly defaultFormat?: TFormat;
}
