// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { SliderComponent } from '@pixel-brewery/mosaik-elements-angular/components/slider';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { AudioActivityOrbComponent, AudioSignalQualityIndicatorComponent } from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { AudioIndicatorsPageViewPresenter } from './AudioIndicatorsPageViewPresenter';

// #endregion

/**
 * `ngp-audio-activity-orb` and `ngp-audio-signal-quality-indicator`, one section per use case:
 *
 * - every activity state of the orb with its level, size, icon, compact presentation and waveform;
 * - every signal quality of the indicator with its meter, description and settle time;
 * - both driven by a deterministic simulated signal instead of a microphone.
 */
@Component({
    selector: 'app-audio-indicators-page',
    templateUrl: './AudioIndicatorsPageView.html',
    styleUrl: './AudioIndicatorsPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AudioActivityOrbComponent,
        AudioSignalQualityIndicatorComponent,
        DemoPageComponent,
        DemoSectionComponent,
        SegmentComponent,
        SegmentItemComponent,
        SliderComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(AudioIndicatorsPageViewPresenter)],
})
export class AudioIndicatorsPageView extends View<AudioIndicatorsPageViewPresenter> {}
