// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DialogService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { AvatarComponent } from '@pixel-brewery/mosaik-elements-angular/components/avatar';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ImageComponent } from '@pixel-brewery/mosaik-elements-angular/components/image';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { ImagePreviewDirective, ImagePreviewGroupDirective, ImagePreviewImagePipe, ImagePreviewService } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { ImagePreviewOverlays } from './ImagePreviewOverlays';
import { ImagePreviewPageViewPresenter } from './ImagePreviewPageViewPresenter';

// #endregion

/**
 * The image preview family: `ngpImagePreview` on `mosaik-image` and `mosaik-avatar`, `ngpImagePreviewGroup`, the
 * `ngpImagePreviewImage` pipe, the service with its reference and the dialog surface of `ngp-image-preview`, one section per
 * use case:
 *
 * - a single picture with every viewer option;
 * - avatars with their own picture, with a replacement picture and without one;
 * - a gallery that opens as one navigable collection;
 * - the service and the reference it returns (step, select, close and the `closed` notification);
 * - the dialog surface directive in a regular Mosaik dialog.
 */
@Component({
    selector: 'app-image-preview-page',
    templateUrl: './ImagePreviewPageView.html',
    styleUrl: './ImagePreviewPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AvatarComponent,
        ButtonComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        ImageComponent,
        ImagePreviewDirective,
        ImagePreviewGroupDirective,
        ImagePreviewImagePipe,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [DialogService, ImagePreviewService, ImagePreviewOverlays, provideViewPresenter(ImagePreviewPageViewPresenter)],
})
export class ImagePreviewPageView extends View<ImagePreviewPageViewPresenter> {}
