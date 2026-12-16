// #region Imports

import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ImageComponent } from '@pixel-brewery/mosaik-elements-angular/components/image';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ImagePreviewDialogSurfaceDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { SurfaceDialogViewPresenter } from './SurfaceDialogViewPresenter';

// #endregion

/**
 * The content of the dialog that shows a picture either on the regular dialog surface or on the invisible surface
 * `ngpImagePreviewDialogSurface` creates for the full-screen preview.
 */
@Component({
    selector: 'app-surface-dialog',
    templateUrl: './SurfaceDialogView.html',
    styleUrl: './SurfaceDialogView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [ButtonComponent, CommandDirective, ImageComponent, ImagePreviewDialogSurfaceDirective, NgTemplateOutlet, TextComponent],
    providers: [provideViewPresenter(SurfaceDialogViewPresenter)],
})
export class SurfaceDialogView extends View<SurfaceDialogViewPresenter> {}
