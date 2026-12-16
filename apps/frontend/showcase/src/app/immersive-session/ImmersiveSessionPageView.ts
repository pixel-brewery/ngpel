// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BannerComponent } from '@pixel-brewery/mosaik-elements-angular/components/banner';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    AudioActivityOrbComponent,
    AudioSignalQualityIndicatorComponent,
    ImmersiveSessionOrbAnchorDirective,
    ImmersiveSessionShellComponent,
    VoiceSessionControlsComponent,
} from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { ImmersiveSessionPageViewPresenter } from './ImmersiveSessionPageViewPresenter';

// #endregion

/**
 * `ngp-immersive-session-shell` with `ngpImmersiveSessionOrbAnchor`, shown in a frame of the page, in one section:
 *
 * - every phase in the standard and the orb layout, with the projected notification, header, status, preparation,
 *   stage, orb, aside, rail handle, rail, footer, caption and overlay content;
 * - the rail attachment and width, modal focus handling with an application-owned modal layer, idle fading and the
 *   dismissible overlay.
 */
@Component({
    selector: 'app-immersive-session-page',
    templateUrl: './ImmersiveSessionPageView.html',
    styleUrl: './ImmersiveSessionPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AudioActivityOrbComponent,
        AudioSignalQualityIndicatorComponent,
        BannerComponent,
        ButtonComponent,
        CardComponent,
        ChipComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        ImmersiveSessionOrbAnchorDirective,
        ImmersiveSessionShellComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        VoiceSessionControlsComponent,
    ],
    providers: [provideViewPresenter(ImmersiveSessionPageViewPresenter)],
})
export class ImmersiveSessionPageView extends View<ImmersiveSessionPageViewPresenter> {}
