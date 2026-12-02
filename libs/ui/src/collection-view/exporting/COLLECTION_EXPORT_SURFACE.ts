// #region Imports

import { InjectionToken } from '@angular/core';
import type { ICollectionExportSurface } from './ICollectionExportSurface';

// #endregion

/**
 * Token of the surface that shows collection exports.
 *
 * @internal
 */
export const COLLECTION_EXPORT_SURFACE: InjectionToken<ICollectionExportSurface> = new InjectionToken<ICollectionExportSurface>('COLLECTION_EXPORT_SURFACE');
