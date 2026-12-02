// #region Imports

import { type EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { COLLECTION_EXPORT_SURFACE } from './COLLECTION_EXPORT_SURFACE';
import type { ICollectionExportSurface } from './ICollectionExportSurface';

// #endregion

/**
 * Tells collection exports where to open.
 *
 * @param surface - The drawer, dialog, page or any other surface of the application.
 * @returns The providers of the application or of a route.
 * @public
 */
export function provideCollectionExport(surface: ICollectionExportSurface): EnvironmentProviders {
    return makeEnvironmentProviders([{ provide: COLLECTION_EXPORT_SURFACE, useValue: surface }]);
}
