// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import type { AudioActivityState, AudioSignalQuality } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { interval, of, switchMap } from 'rxjs';
import { decibelsOfLevel } from './decibelsOfLevel';
import type { IAudioOption } from './IAudioOption';
import { QUALITY_LABELS } from './QUALITY_LABELS';
import { qualityOfLevel } from './qualityOfLevel';
import { simulatedLevel } from './simulatedLevel';

// #endregion

const TICK_IN_MILLISECONDS = 80;
const STOPPED = -1;

const STATES: ReadonlyArray<IAudioOption<AudioActivityState>> = [
    { value: 'idle', label: 'Idle' },
    { value: 'listening', label: 'Listening' },
    { value: 'thinking', label: 'Thinking' },
    { value: 'speaking', label: 'Speaking' },
    { value: 'paused', label: 'Paused' },
    { value: 'completed', label: 'Completed' },
    { value: 'error', label: 'Error' },
];

const SIZES: ReadonlyArray<IAudioOption<number>> = [
    { value: 160, label: 'Small' },
    { value: 224, label: 'Medium' },
    { value: 288, label: 'Large' },
];

const ICONS: ReadonlyArray<IAudioOption<string>> = [
    { value: 'microphone', label: 'Microphone' },
    { value: 'volume', label: 'Speaker' },
    { value: 'sparkle', label: 'Assistant' },
];

const QUALITIES: ReadonlyArray<IAudioOption<AudioSignalQuality>> = [
    { value: 'unknown', label: 'Unknown' },
    { value: 'no-signal', label: 'No signal' },
    { value: 'poor', label: 'Poor' },
    { value: 'fair', label: 'Fair' },
    { value: 'good', label: 'Good' },
    { value: 'clipping', label: 'Clipping' },
];

const SETTLE_TIMES: ReadonlyArray<IAudioOption<number>> = [
    { value: 0, label: 'Immediate' },
    { value: 1000, label: 'Settle 1 s' },
    { value: 3000, label: 'Settle 3 s' },
];

/**
 * The state of the audio indicators page: the controls of the orb and the quality indicator, and a deterministic
 * simulated signal that drives both.
 */
@Injectable()
export class AudioIndicatorsPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _orbState = signal<AudioActivityState>('listening');
    private readonly _orbLevel = signal<number>(0.45);
    private readonly _orbSize = signal<number>(224);
    private readonly _orbIcon = signal<string>('microphone');
    private readonly _compact = signal<boolean>(false);
    private readonly _waveform = signal<boolean>(true);
    private readonly _audioError = signal<string | null>(null);
    private readonly _quality = signal<AudioSignalQuality>('good');
    private readonly _qualitySettleTime = signal<number>(0);
    private readonly _meter = signal<boolean>(true);
    private readonly _descriptionVisible = signal<boolean>(true);
    private readonly _simulating = signal<boolean>(true);
    private readonly _simulatedSettleTime = signal<number>(1000);
    private readonly _orbAriaLabel = computed(() => `Voice activity: ${this._orbState()}, level ${Math.round(this._orbLevel() * 100)} percent`);
    private readonly _audioErrorFeedback = computed(() => {
        const message = this._audioError();
        return message ? `audioError reported "${message}".` : 'audioError has not reported anything; it reports Web Audio or canvas failures of the waveform.';
    });
    private readonly _qualityDescription = computed(() => {
        switch (this._quality()) {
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
    private readonly _tick = toSignal(toObservable(this._simulating).pipe(switchMap((running) => (running ? interval(TICK_IN_MILLISECONDS) : of(STOPPED)))), {
        initialValue: STOPPED,
    });
    private readonly _simulatedLevel = computed(() => {
        const tick = this._tick();
        return tick === STOPPED ? 0 : simulatedLevel(tick);
    });
    private readonly _simulatedQuality = computed<AudioSignalQuality>(() => (this._simulating() ? qualityOfLevel(this._simulatedLevel()) : 'unknown'));
    private readonly _simulatedDescription = computed(() => (this._simulating() ? decibelsOfLevel(this._simulatedLevel()) : null));
    private readonly _simulationSummary = computed(() =>
        this._simulating()
            ? `Tick ${this._tick()}: level ${this._simulatedLevel().toFixed(2)}, classified as ${this._simulatedQuality()}.`
            : 'The simulated signal is stopped; the orb rests and the indicator reports an unknown quality.',
    );
    private readonly _selectOrbStateCommand = command<AudioActivityState>((value) => this._orbState.set(value));
    private readonly _setOrbLevelCommand = command<number>((value) => this._orbLevel.set(value));
    private readonly _selectOrbSizeCommand = command<number>((value) => this._orbSize.set(value));
    private readonly _selectOrbIconCommand = command<string>((value) => this._orbIcon.set(value));
    private readonly _setCompactCommand = command<boolean>((value) => this._compact.set(value));
    private readonly _setWaveformCommand = command<boolean>((value) => this._waveform.set(value));
    private readonly _reportAudioErrorCommand = command<string | null>((value) => this._audioError.set(value));
    private readonly _selectQualityCommand = command<AudioSignalQuality>((value) => this._quality.set(value));
    private readonly _selectQualitySettleTimeCommand = command<number>((value) => this._qualitySettleTime.set(value));
    private readonly _setMeterCommand = command<boolean>((value) => this._meter.set(value));
    private readonly _setDescriptionVisibleCommand = command<boolean>((value) => this._descriptionVisible.set(value));
    private readonly _setSimulatingCommand = command<boolean>((value) => this._simulating.set(value));
    private readonly _selectSimulatedSettleTimeCommand = command<number>((value) => this._simulatedSettleTime.set(value));

    // #endregion

    // #region Properties

    /**
     * The selectable activity states.
     */
    public get states(): ReadonlyArray<IAudioOption<AudioActivityState>> {
        return STATES;
    }

    /**
     * The selectable orb diameters in pixels.
     */
    public get sizes(): ReadonlyArray<IAudioOption<number>> {
        return SIZES;
    }

    /**
     * The selectable center icons.
     */
    public get icons(): ReadonlyArray<IAudioOption<string>> {
        return ICONS;
    }

    /**
     * The selectable signal qualities.
     */
    public get qualities(): ReadonlyArray<IAudioOption<AudioSignalQuality>> {
        return QUALITIES;
    }

    /**
     * The selectable settle times in milliseconds.
     */
    public get settleTimes(): ReadonlyArray<IAudioOption<number>> {
        return SETTLE_TIMES;
    }

    /**
     * The visible label of each signal quality.
     */
    public get qualityLabels(): Readonly<Record<AudioSignalQuality, string>> {
        return QUALITY_LABELS;
    }

    /**
     * The state of the first orb.
     */
    public get orbState(): Signal<AudioActivityState> {
        return this._orbState.asReadonly();
    }

    /**
     * The activity level of the first orb.
     */
    public get orbLevel(): Signal<number> {
        return this._orbLevel.asReadonly();
    }

    /**
     * The diameter of the first orb in pixels.
     */
    public get orbSize(): Signal<number> {
        return this._orbSize.asReadonly();
    }

    /**
     * The center icon of the first orb.
     */
    public get orbIcon(): Signal<string> {
        return this._orbIcon.asReadonly();
    }

    /**
     * Whether the first orb uses its compact presentation.
     */
    public get compact(): Signal<boolean> {
        return this._compact.asReadonly();
    }

    /**
     * Whether the first orb renders its waveform.
     */
    public get waveform(): Signal<boolean> {
        return this._waveform.asReadonly();
    }

    /**
     * The message of the last waveform error.
     */
    public get audioError(): Signal<string | null> {
        return this._audioError.asReadonly();
    }

    /**
     * The quality of the second section.
     */
    public get quality(): Signal<AudioSignalQuality> {
        return this._quality.asReadonly();
    }

    /**
     * The settle time of the second section in milliseconds.
     */
    public get qualitySettleTime(): Signal<number> {
        return this._qualitySettleTime.asReadonly();
    }

    /**
     * Whether the indicator of the second section renders its meter.
     */
    public get meter(): Signal<boolean> {
        return this._meter.asReadonly();
    }

    /**
     * Whether the indicator of the second section shows its description.
     */
    public get descriptionVisible(): Signal<boolean> {
        return this._descriptionVisible.asReadonly();
    }

    /**
     * Whether the simulated signal runs.
     */
    public get simulating(): Signal<boolean> {
        return this._simulating.asReadonly();
    }

    /**
     * The settle time of the simulated indicator in milliseconds.
     */
    public get simulatedSettleTime(): Signal<number> {
        return this._simulatedSettleTime.asReadonly();
    }

    /**
     * The accessible description of the first orb.
     */
    public get orbAriaLabel(): Signal<string> {
        return this._orbAriaLabel;
    }

    /**
     * Describes the waveform errors the first orb reported.
     */
    public get audioErrorFeedback(): Signal<string> {
        return this._audioErrorFeedback;
    }

    /**
     * A plausible measured level for the chosen quality.
     */
    public get qualityDescription(): Signal<string | null> {
        return this._qualityDescription;
    }

    /**
     * The current tick of the simulated signal, or `-1` while it is stopped.
     */
    public get tick(): Signal<number> {
        return this._tick;
    }

    /**
     * The current level of the simulated signal.
     */
    public get simulatedLevel(): Signal<number> {
        return this._simulatedLevel;
    }

    /**
     * The quality of the simulated signal.
     */
    public get simulatedQuality(): Signal<AudioSignalQuality> {
        return this._simulatedQuality;
    }

    /**
     * The measured level of the simulated signal.
     */
    public get simulatedDescription(): Signal<string | null> {
        return this._simulatedDescription;
    }

    /**
     * Describes the current sample of the simulated signal.
     */
    public get simulationSummary(): Signal<string> {
        return this._simulationSummary;
    }

    /**
     * Chooses the state of the first orb.
     */
    public get selectOrbStateCommand(): Command<AudioActivityState> {
        return this._selectOrbStateCommand;
    }

    /**
     * Sets the activity level of the first orb.
     */
    public get setOrbLevelCommand(): Command<number> {
        return this._setOrbLevelCommand;
    }

    /**
     * Chooses the diameter of the first orb.
     */
    public get selectOrbSizeCommand(): Command<number> {
        return this._selectOrbSizeCommand;
    }

    /**
     * Chooses the center icon of the first orb.
     */
    public get selectOrbIconCommand(): Command<string> {
        return this._selectOrbIconCommand;
    }

    /**
     * Turns the compact presentation of the first orb on or off.
     */
    public get setCompactCommand(): Command<boolean> {
        return this._setCompactCommand;
    }

    /**
     * Turns the waveform of the first orb on or off.
     */
    public get setWaveformCommand(): Command<boolean> {
        return this._setWaveformCommand;
    }

    /**
     * Records the message of a waveform error.
     */
    public get reportAudioErrorCommand(): Command<string | null> {
        return this._reportAudioErrorCommand;
    }

    /**
     * Chooses the quality of the second section.
     */
    public get selectQualityCommand(): Command<AudioSignalQuality> {
        return this._selectQualityCommand;
    }

    /**
     * Chooses the settle time of the second section.
     */
    public get selectQualitySettleTimeCommand(): Command<number> {
        return this._selectQualitySettleTimeCommand;
    }

    /**
     * Turns the meter of the second section on or off.
     */
    public get setMeterCommand(): Command<boolean> {
        return this._setMeterCommand;
    }

    /**
     * Shows or hides the description of the second section.
     */
    public get setDescriptionVisibleCommand(): Command<boolean> {
        return this._setDescriptionVisibleCommand;
    }

    /**
     * Starts or stops the simulated signal.
     */
    public get setSimulatingCommand(): Command<boolean> {
        return this._setSimulatingCommand;
    }

    /**
     * Chooses the settle time of the simulated indicator.
     */
    public get selectSimulatedSettleTimeCommand(): Command<number> {
        return this._selectSimulatedSettleTimeCommand;
    }

    // #endregion
}
