// #region Imports

import { inject, Injectable } from '@angular/core';
import { DialogService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ImagePreviewService, type IImagePreviewConfig, type ImagePreviewRef } from '@pixel-brewery/ngpel-ui';
import { GALLERY_IMAGES } from './GALLERY_IMAGES';
import type { ISampleImage } from './ISampleImage';
import type { ISurfaceDialogData } from './ISurfaceDialogData';
import { SurfaceDialogView } from './SurfaceDialogView';

// #endregion

/**
 * Opens the overlays of the image preview page: the sample gallery in `ngp-image-preview` and the dialog that compares
 * the regular dialog surface with the image preview surface.
 *
 * @remarks
 * Provided by the page View together with the dialog and image preview services it uses.
 */
@Injectable()
export class ImagePreviewOverlays {
    // #region Fields

    private readonly _dialogService = inject(DialogService);
    private readonly _imagePreviewService = inject(ImagePreviewService);

    // #endregion

    // #region Methods

    /**
     * Opens the sample gallery at one picture.
     *
     * @param index - The index of the picture shown first.
     * @param config - The viewer options.
     * @returns The reference that drives the open viewer.
     */
    public openGallery(index: number, config: IImagePreviewConfig): ImagePreviewRef {
        return this._imagePreviewService.open(
            GALLERY_IMAGES.map((image) => ({ src: image.src, alt: image.alt, width: image.width, height: image.height })),
            { ...config, labels: { close: 'Close the gallery', viewer: 'Gallery preview' } },
            index,
        );
    }

    /**
     * Opens a Mosaik dialog with or without the image preview surface.
     *
     * @param transparent - Whether the dialog content applies `ngpImagePreviewDialogSurface`.
     */
    public openSurfaceDialog(transparent: boolean): void {
        this._dialogService.show<ISurfaceDialogData>(SurfaceDialogView, {
            data: { image: GALLERY_IMAGES[1] as ISampleImage, transparent },
            hasBackdrop: true,
            backdropStrategy: 'own',
            clickOutsideToClose: true,
            pressEscapeToClose: true,
            size: { width: '36rem' },
            maxSize: { width: '100vw', height: '100vh' },
        });
    }

    // #endregion
}
