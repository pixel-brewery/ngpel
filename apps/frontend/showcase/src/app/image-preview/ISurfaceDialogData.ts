// #region Imports

import type { ISampleImage } from './ISampleImage';

// #endregion

/**
 * The data of the dialog that compares a regular Mosaik dialog with the image preview surface.
 */
export interface ISurfaceDialogData {
    /**
     * The picture the dialog shows.
     */
    readonly image: ISampleImage;

    /**
     * Whether the dialog applies `ngpImagePreviewDialogSurface`, which removes its background, border and shadow.
     */
    readonly transparent: boolean;
}
