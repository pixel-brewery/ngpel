// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { PromptBoxComponent, PromptBoxVoiceRecorderToolComponent } from '@pixel-brewery/mosaik-elements-angular/components/prompt-box';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { AudioActivityOrbComponent, VoiceRecorderDirective, VoiceSessionControlsComponent } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { VoiceSessionPageViewPresenter } from './VoiceSessionPageViewPresenter';

// #endregion

/**
 * `ngp-voice-session-controls` and the `ngpVoiceRecorder` bridge on the Mosaik prompt box recorder tool, one section per
 * use case:
 *
 * - every session state the controls render, driven from toggles, with the transitions they request and a simulated
 *   end of the session;
 * - the presentation inputs: panel or inline layout, compact sizes, end activation, optional actions and icons;
 * - dictation into a prompt box through the recorder of `ngpel-core`, with its live recorder state.
 */
@Component({
    selector: 'app-voice-session-page',
    templateUrl: './VoiceSessionPageView.html',
    styleUrl: './VoiceSessionPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AudioActivityOrbComponent,
        ButtonComponent,
        CardComponent,
        ChipComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        PromptBoxComponent,
        PromptBoxVoiceRecorderToolComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        VoiceRecorderDirective,
        VoiceSessionControlsComponent,
    ],
    providers: [provideViewPresenter(VoiceSessionPageViewPresenter)],
})
export class VoiceSessionPageView extends View<VoiceSessionPageViewPresenter> {}
