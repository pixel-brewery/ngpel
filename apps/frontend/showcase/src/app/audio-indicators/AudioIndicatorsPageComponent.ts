// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { SliderComponent } from '@pixel-brewery/mosaik-elements-angular/components/slider';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { AudioActivityOrbComponent, AudioSignalQualityIndicatorComponent, type AudioActivityState, type AudioSignalQuality } from '@pixel-brewery/ngpel-ui';
import { interval, of, switchMap } from 'rxjs';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { decibelsOfLevel } from './decibelsOfLevel';
import { QUALITY_LABELS } from './QUALITY_LABELS';
import { qualityOfLevel } from './qualityOfLevel';
import { simulatedLevel } from './simulatedLevel';

// #endregion

const TICK_IN_MILLISECONDS = 80;
const STOPPED = -1;

/**
 * `ngp-audio-activity-orb` and `ngp-audio-signal-quality-indicator`, one section per use case:
 *
 * - every activity state of the orb with its level, size, icon, compact presentation and waveform;
 * - every signal quality of the indicator with its meter, description and settle time;
 * - both driven by a deterministic simulated signal instead of a microphone.
 */
@Component({
    selector: 'app-audio-indicators-page',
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
    template: `
        <app-demo-page
            heading="Audio indicators"
            description="Visual feedback for voice features: an activity orb for listening and speaking, and an indicator for the technical quality of the microphone signal. Both only visualize what the host supplies; this page supplies levels from controls and from a simulated signal, so no microphone is needed."
        >
            <app-demo-section
                heading="1. Activity orb"
                description="Choose the state and the level. The waveform analyses a media stream while listening; without a stream, as here, its bars stay at rest and speaking or thinking show the busy crest. A real stream would need the microphone, which this page never requests."
            >
                <mosaik-segment appDemoControls aria-label="Activity state">
                    @for (option of states; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="orbState() === option.value"
                            (checked)="orbState.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-slider
                    appDemoControls
                    class="w-56"
                    label="Activity level"
                    [min]="0"
                    [max]="1"
                    [step]="0.05"
                    [value]="orbLevel()"
                    (rangeValueChanged)="orbLevel.set($event.newValue)"
                />
                <mosaik-segment appDemoControls aria-label="Size">
                    @for (option of sizes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="orbSize() === option.value"
                            (checked)="orbSize.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Icon">
                    @for (option of icons; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="orbIcon() === option.value"
                            (checked)="orbIcon.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch appDemoControls label="Compact" [isChecked]="compact()" (checked)="compact.set(true)" (unchecked)="compact.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Waveform"
                    [isChecked]="waveform()"
                    (checked)="waveform.set(true)"
                    (unchecked)="waveform.set(false)"
                />
                <div class="flex min-w-0 justify-center p-4">
                    <ngp-audio-activity-orb
                        [ariaLabel]="orbAriaLabel()"
                        [state]="orbState()"
                        [activityLevel]="orbLevel()"
                        [size]="orbSize()"
                        [iconName]="orbIcon()"
                        [compact]="compact()"
                        [waveformVisible]="waveform()"
                        (audioError)="audioError.set($event.message)"
                    />
                </div>
                <mosaik-text [text]="audioErrorFeedback()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Signal quality"
                description="Choose the quality the host measured. The four-bar meter and the description are optional; a settle time samples the input and shows the quality that dominated the window, so a quick change appears only once it lasts."
            >
                <mosaik-segment appDemoControls aria-label="Signal quality">
                    @for (option of qualities; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="quality() === option.value"
                            (checked)="quality.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Settle time">
                    @for (option of settleTimes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="qualitySettleTime() === option.value"
                            (checked)="qualitySettleTime.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch appDemoControls label="Meter" [isChecked]="meter()" (checked)="meter.set(true)" (unchecked)="meter.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Description"
                    [isChecked]="descriptionVisible()"
                    (checked)="descriptionVisible.set(true)"
                    (unchecked)="descriptionVisible.set(false)"
                />
                <ngp-audio-signal-quality-indicator
                    [quality]="quality()"
                    [label]="qualityLabels[quality()]"
                    [description]="qualityDescription()"
                    [showMeter]="meter()"
                    [descriptionVisible]="descriptionVisible()"
                    [settleTime]="qualitySettleTime()"
                />
            </app-demo-section>

            <app-demo-section
                heading="3. Simulated signal"
                description="A deterministic signal replaces the microphone: a short silence, speech-like movement and a loud passage that clips, repeating every 13 seconds. The orb follows the level, the indicator classifies it; a settle time calms the indicator."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Run the signal"
                    [isChecked]="simulating()"
                    (checked)="simulating.set(true)"
                    (unchecked)="simulating.set(false)"
                />
                <mosaik-segment appDemoControls aria-label="Settle time of the simulated signal">
                    @for (option of settleTimes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="simulatedSettleTime() === option.value"
                            (checked)="simulatedSettleTime.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <div class="flex min-w-0 flex-col items-center gap-4 p-4">
                    <ngp-audio-activity-orb
                        ariaLabel="Simulated microphone input"
                        [state]="simulating() ? 'listening' : 'idle'"
                        [activityLevel]="simulatedLevel()"
                        [size]="224"
                    />
                    <ngp-audio-signal-quality-indicator
                        [quality]="simulatedQuality()"
                        [label]="qualityLabels[simulatedQuality()]"
                        [description]="simulatedDescription()"
                        [settleTime]="simulatedSettleTime()"
                    />
                </div>
                <mosaik-text [text]="simulationSummary()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class AudioIndicatorsPageComponent {
    // #region Properties

    /**
     * The selectable activity states.
     */
    protected readonly states: ReadonlyArray<{ readonly value: AudioActivityState; readonly label: string }> = [
        { value: 'idle', label: 'Idle' },
        { value: 'listening', label: 'Listening' },
        { value: 'thinking', label: 'Thinking' },
        { value: 'speaking', label: 'Speaking' },
        { value: 'paused', label: 'Paused' },
        { value: 'completed', label: 'Completed' },
        { value: 'error', label: 'Error' },
    ];

    /**
     * The selectable orb diameters in pixels.
     */
    protected readonly sizes: ReadonlyArray<{ readonly value: number; readonly label: string }> = [
        { value: 160, label: 'Small' },
        { value: 224, label: 'Medium' },
        { value: 288, label: 'Large' },
    ];

    /**
     * The selectable center icons.
     */
    protected readonly icons: ReadonlyArray<{ readonly value: string; readonly label: string }> = [
        { value: 'microphone', label: 'Microphone' },
        { value: 'volume', label: 'Speaker' },
        { value: 'sparkle', label: 'Assistant' },
    ];

    /**
     * The selectable signal qualities.
     */
    protected readonly qualities: ReadonlyArray<{ readonly value: AudioSignalQuality; readonly label: string }> = [
        { value: 'unknown', label: 'Unknown' },
        { value: 'no-signal', label: 'No signal' },
        { value: 'poor', label: 'Poor' },
        { value: 'fair', label: 'Fair' },
        { value: 'good', label: 'Good' },
        { value: 'clipping', label: 'Clipping' },
    ];

    /**
     * The selectable settle times in milliseconds.
     */
    protected readonly settleTimes: ReadonlyArray<{ readonly value: number; readonly label: string }> = [
        { value: 0, label: 'Immediate' },
        { value: 1000, label: 'Settle 1 s' },
        { value: 3000, label: 'Settle 3 s' },
    ];

    /**
     * The visible label of each signal quality.
     */
    protected readonly qualityLabels = QUALITY_LABELS;

    /**
     * The state of the first orb.
     */
    protected readonly orbState = signal<AudioActivityState>('listening');

    /**
     * The activity level of the first orb.
     */
    protected readonly orbLevel = signal(0.45);

    /**
     * The diameter of the first orb in pixels.
     */
    protected readonly orbSize = signal(224);

    /**
     * The center icon of the first orb.
     */
    protected readonly orbIcon = signal('microphone');

    /**
     * Whether the first orb uses its compact presentation.
     */
    protected readonly compact = signal(false);

    /**
     * Whether the first orb renders its waveform.
     */
    protected readonly waveform = signal(true);

    /**
     * The accessible description of the first orb.
     */
    protected readonly orbAriaLabel = computed(() => `Voice activity: ${this.orbState()}, level ${Math.round(this.orbLevel() * 100)} percent`);

    /**
     * The message of the last waveform error.
     */
    protected readonly audioError = signal<string | null>(null);

    /**
     * Describes the waveform errors the first orb reported.
     */
    protected readonly audioErrorFeedback = computed(() => {
        const message = this.audioError();
        return message ? `audioError reported "${message}".` : 'audioError has not reported anything; it reports Web Audio or canvas failures of the waveform.';
    });

    /**
     * The quality of the second section.
     */
    protected readonly quality = signal<AudioSignalQuality>('good');

    /**
     * The settle time of the second section in milliseconds.
     */
    protected readonly qualitySettleTime = signal(0);

    /**
     * Whether the indicator of the second section renders its meter.
     */
    protected readonly meter = signal(true);

    /**
     * Whether the indicator of the second section shows its description.
     */
    protected readonly descriptionVisible = signal(true);

    /**
     * A plausible measured level for the chosen quality.
     */
    protected readonly qualityDescription = computed(() => {
        switch (this.quality()) {
            case 'good':
                return '-14 dBFS';
            case 'fair':
                return '-24 dBFS';
            case 'poor':
                return '-38 dBFS';
            case 'clipping':
                return '0 dBFS';
            case 'no-signal':
                return '-60 dBFS';
            default:
                return null;
        }
    });

    /**
     * Whether the simulated signal runs.
     */
    protected readonly simulating = signal(true);

    /**
     * The settle time of the simulated indicator in milliseconds.
     */
    protected readonly simulatedSettleTime = signal(1000);

    /**
     * The current tick of the simulated signal, or `STOPPED`.
     */
    protected readonly tick = toSignal(toObservable(this.simulating).pipe(switchMap((running) => (running ? interval(TICK_IN_MILLISECONDS) : of(STOPPED)))), {
        initialValue: STOPPED,
    });

    /**
     * The current level of the simulated signal.
     */
    protected readonly simulatedLevel = computed(() => {
        const tick = this.tick();
        return tick === STOPPED ? 0 : simulatedLevel(tick);
    });

    /**
     * The quality of the simulated signal.
     */
    protected readonly simulatedQuality = computed<AudioSignalQuality>(() => (this.simulating() ? qualityOfLevel(this.simulatedLevel()) : 'unknown'));

    /**
     * The measured level of the simulated signal.
     */
    protected readonly simulatedDescription = computed(() => (this.simulating() ? decibelsOfLevel(this.simulatedLevel()) : null));

    /**
     * Describes the current sample of the simulated signal.
     */
    protected readonly simulationSummary = computed(() =>
        this.simulating()
            ? `Tick ${this.tick()}: level ${this.simulatedLevel().toFixed(2)}, classified as ${this.simulatedQuality()}.`
            : 'The simulated signal is stopped; the orb rests and the indicator reports an unknown quality.',
    );

    // #endregion
}
