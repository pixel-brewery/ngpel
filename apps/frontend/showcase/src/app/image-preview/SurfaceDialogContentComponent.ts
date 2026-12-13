// #region Imports

import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ImageComponent } from '@pixel-brewery/mosaik-elements-angular/components/image';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { DIALOG_REF, DIALOG_REF_DATA } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ImagePreviewDialogSurfaceDirective } from '@pixel-brewery/ngpel-ui';
import type { ISurfaceDialogData } from './ISurfaceDialogData';

// #endregion

/**
 * The content of the dialog that shows a picture either on the regular dialog surface or on the invisible surface
 * `ngpImagePreviewDialogSurface` creates for the full-screen preview.
 */
@Component({
    selector: 'app-surface-dialog-content',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [ButtonComponent, ImageComponent, ImagePreviewDialogSurfaceDirective, NgTemplateOutlet, TextComponent],
    template: `
        <ng-template #body>
            <div class="flex min-w-0 flex-col items-center gap-4 p-4">
                <mosaik-image class="w-full max-w-md" [src]="data.image.src" [alt]="data.image.alt" ratio="3/2" fit="contain" />
                <mosaik-text [text]="caption" [wrap]="true" alignment="center" />
                <mosaik-button label="Close" variant="primary" (click)="close()" />
            </div>
        </ng-template>
        @if (data.transparent) {
            <div ngpImagePreviewDialogSurface><ng-container [ngTemplateOutlet]="body" /></div>
        } @else {
            <ng-container [ngTemplateOutlet]="body" />
        }
    `,
})
export class SurfaceDialogContentComponent {
    // #region Fields

    private readonly _dialogRef = inject(DIALOG_REF);

    // #endregion

    // #region Properties

    /**
     * The picture and the surface the dialog uses.
     */
    protected readonly data = inject<ISurfaceDialogData>(DIALOG_REF_DATA);

    /**
     * Explains which surface the dialog uses.
     */
    protected readonly caption = this.data.transparent
        ? 'ngpImagePreviewDialogSurface removed the dialog background, border and shadow; closing restores them.'
        : 'A regular Mosaik dialog keeps its background, border and shadow.';

    // #endregion

    // #region Methods

    /**
     * Closes the dialog.
     */
    protected close(): void {
        this._dialogRef.close();
    }

    // #endregion
}
