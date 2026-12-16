// #region Imports

import { inject, Injectable } from '@angular/core';
import { DIALOG_REF, DIALOG_REF_DATA, type IDialogRef } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { Closeable, ViewPresenter } from '@pixel-brewery/presenter-angular';
import type { ISampleImage } from './ISampleImage';
import type { ISurfaceDialogData } from './ISurfaceDialogData';

// #endregion

/**
 * The state of the dialog that shows a picture either on the regular dialog surface or on the invisible surface
 * `ngpImagePreviewDialogSurface` creates.
 */
@Injectable()
export class SurfaceDialogViewPresenter extends Closeable(ViewPresenter) {
    // #region Fields

    private readonly _dialogRef: IDialogRef = inject(DIALOG_REF);
    private readonly _data: ISurfaceDialogData = inject(DIALOG_REF_DATA);

    // #endregion

    // #region Properties

    /**
     * The picture the dialog shows.
     */
    public get image(): ISampleImage {
        return this._data.image;
    }

    /**
     * Whether the dialog uses the invisible image preview surface.
     */
    public get transparent(): boolean {
        return this._data.transparent;
    }

    /**
     * Explains which surface the dialog uses.
     */
    public get caption(): string {
        return this._data.transparent
            ? 'ngpImagePreviewDialogSurface removed the dialog background, border and shadow; closing restores them.'
            : 'A regular Mosaik dialog keeps its background, border and shadow.';
    }

    // #endregion

    // #region Methods

    /**
     * Closes the dialog.
     */
    public override onExecuteClose(): void {
        this._dialogRef.close();
    }

    // #endregion
}
