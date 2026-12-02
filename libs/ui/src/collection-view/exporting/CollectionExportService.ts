// #region Imports

import { inject, Injectable, Injector, runInInjectionContext } from '@angular/core';
import { COLLECTION_EXPORT_SURFACE } from './COLLECTION_EXPORT_SURFACE';
import type { CollectionExportFormat } from './CollectionExportFormat';
import { createCollectionExportSession } from './createCollectionExportSession';
import type { ICollectionExportRequest } from './ICollectionExportRequest';
import type { ICollectionExportResult } from './ICollectionExportResult';
import type { ICollectionExportSession } from './ICollectionExportSession';

// #endregion

/**
 * Lets the user configure an export in the user interface of the application. Features call {@link open} and do
 * not know where the export opens; the application decides that with `provideCollectionExport()`.
 *
 * @public
 */
@Injectable({ providedIn: 'root' })
export class CollectionExportService {
    // #region Fields

    private readonly _injector: Injector = inject(Injector);

    // #endregion

    // #region Methods

    /**
     * Opens an export and returns the choice of the user.
     *
     * @typeParam TFormat - Formats the export offers.
     * @param request - What can be exported.
     * @returns The selected columns and format, or `undefined` when the user cancels.
     * @throws When the application has no surface for exports.
     * @public
     */
    public async open<TFormat extends string = CollectionExportFormat>(
        request: ICollectionExportRequest<TFormat>,
    ): Promise<ICollectionExportResult<TFormat> | undefined> {
        const surface = this._injector.get(COLLECTION_EXPORT_SURFACE, null);
        if (!surface) {
            throw new Error('No surface for collection exports. Add provideCollectionExport(...) to the providers of the application.');
        }

        const session = createCollectionExportSession(request);
        try {
            // A surface only passes back formats the session offered, and the session ignores every other one.
            await runInInjectionContext(this._injector, () => surface.open(session as unknown as ICollectionExportSession<string>));
        } finally {
            session.cancel();
        }

        return session.outcome;
    }

    // #endregion
}
