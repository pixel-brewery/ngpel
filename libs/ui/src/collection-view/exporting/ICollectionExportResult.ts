// #region Imports

import type { CollectionExportFormat } from './CollectionExportFormat';
import type { ICollectionExportColumn } from './ICollectionExportColumn';

// #endregion

/**
 * The confirmed choice of a collection export.
 *
 * @typeParam TFormat - Formats the export offers.
 * @public
 */
export interface ICollectionExportResult<TFormat extends string = CollectionExportFormat> {
    /** Selected columns in the order of the request. */
    readonly columns: ReadonlyArray<ICollectionExportColumn>;

    /** Chosen format. */
    readonly format: TFormat;
}
