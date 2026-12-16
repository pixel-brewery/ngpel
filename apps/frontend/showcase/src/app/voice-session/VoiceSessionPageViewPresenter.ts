// #region Imports

import { computed, DestroyRef, inject, Injectable, signal, type Signal } from '@angular/core';
import type { Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import { mapAiRailPromptSubmittedEvent, type AudioActivityState, type IVoiceSessionControlLabels } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { timer, type Subscription } from 'rxjs';
import type { AudioAvailability } from './AudioAvailability';
import type { IVoiceSessionOption } from './IVoiceSessionOption';
import { VOICE_SESSION_LABELS } from './VOICE_SESSION_LABELS';

// #endregion

const ENDING_IN_MILLISECONDS = 1500;

const ASSISTANT_ICONS: readonly [string, string] = ['volume', 'volume-off'];

const LAYOUTS: ReadonlyArray<IVoiceSessionOption<'panel' | 'inline'>> = [
    { value: 'panel', label: 'Panel' },
    { value: 'inline', label: 'Inline' },
];

const END_ACTIVATIONS: ReadonlyArray<IVoiceSessionOption<'hold' | 'click'>> = [
    { value: 'hold', label: 'Hold to end' },
    { value: 'click', label: 'Click to end' },
];

const AVAILABILITIES: ReadonlyArray<IVoiceSessionOption<AudioAvailability>> = [
    { value: 'unset', label: 'Not reported' },
    { value: 'available', label: 'Audio available' },
    { value: 'unavailable', label: 'Audio unavailable' },
];

const INACTIVE_VARIANTS: ReadonlyArray<IVoiceSessionOption<Variant>> = [
    { value: 'tertiary', label: 'Tertiary' },
    { value: 'neutral', label: 'Neutral' },
    { value: 'primary', label: 'Primary' },
];

/**
 * The state of the voice session page: the simulated session the controls drive, their presentation inputs and the
 * dictation feedback of the prompt box.
 */
@Injectable()
export class VoiceSessionPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _destroyRef = inject(DestroyRef);
    private readonly _microphoneMuted = signal<boolean>(false);
    private readonly _paused = signal<boolean>(false);
    private readonly _assistantSpeaking = signal<boolean>(true);
    private readonly _assistantMuted = signal<boolean>(false);
    private readonly _disabled = signal<boolean>(false);
    private readonly _endBusy = signal<boolean>(false);
    private readonly _layout = signal<'panel' | 'inline'>('inline');
    private readonly _endActivation = signal<'hold' | 'click'>('click');
    private readonly _availability = signal<AudioAvailability>('unset');
    private readonly _inactiveVariant = signal<Variant>('tertiary');
    private readonly _compact = signal<boolean>(false);
    private readonly _canPause = signal<boolean>(true);
    private readonly _canEnd = signal<boolean>(true);
    private readonly _showAssistantControl = signal<boolean>(true);
    private readonly _secondaryAction = signal<boolean>(true);
    private readonly _recorderEnabled = signal<boolean>(true);
    private readonly _ended = signal<boolean>(false);
    private readonly _lastRequest = signal<string>('Press a control to request a transition.');
    private readonly _recorderFeedback = signal<string>('Press the microphone in the prompt box to dictate.');
    private readonly _orbState = computed<AudioActivityState>(() => {
        if (this._ended()) {
            return 'completed';
        }
        if (this._endBusy()) {
            return 'thinking';
        }
        if (this._paused()) {
            return 'paused';
        }
        if (this._assistantSpeaking()) {
            return 'speaking';
        }
        return this._microphoneMuted() ? 'idle' : 'listening';
    });
    private readonly _orbLevel = computed(() => (this._orbState() === 'speaking' ? 0.7 : this._orbState() === 'listening' ? 0.4 : 0));
    private readonly _orbIcon = computed(() => (this._assistantSpeaking() ? 'volume' : 'microphone'));
    private readonly _assistantAudioAvailable = computed(() => (this._availability() === 'unset' ? undefined : this._availability() === 'available'));
    private readonly _setMicrophoneMutedCommand = command<boolean>((value) => this._microphoneMuted.set(value));
    private readonly _setPausedCommand = command<boolean>((value) => this._paused.set(value));
    private readonly _setAssistantSpeakingCommand = command<boolean>((value) => this._assistantSpeaking.set(value));
    private readonly _setAssistantMutedCommand = command<boolean>((value) => this._assistantMuted.set(value));
    private readonly _setDisabledCommand = command<boolean>((value) => this._disabled.set(value));
    private readonly _setEndBusyCommand = command<boolean>((value) => this._endBusy.set(value));
    private readonly _selectLayoutCommand = command<'panel' | 'inline'>((value) => this._layout.set(value));
    private readonly _selectEndActivationCommand = command<'hold' | 'click'>((value) => this._endActivation.set(value));
    private readonly _selectAvailabilityCommand = command<AudioAvailability>((value) => this._availability.set(value));
    private readonly _selectInactiveVariantCommand = command<Variant>((value) => this._inactiveVariant.set(value));
    private readonly _setCompactCommand = command<boolean>((value) => this._compact.set(value));
    private readonly _setCanPauseCommand = command<boolean>((value) => this._canPause.set(value));
    private readonly _setCanEndCommand = command<boolean>((value) => this._canEnd.set(value));
    private readonly _setShowAssistantControlCommand = command<boolean>((value) => this._showAssistantControl.set(value));
    private readonly _setSecondaryActionCommand = command<boolean>((value) => this._secondaryAction.set(value));
    private readonly _setRecorderEnabledCommand = command<boolean>((value) => this._recorderEnabled.set(value));
    private readonly _requestMicrophoneMutedCommand = command<boolean>((muted) => this.onExecuteRequestMicrophoneMutedCommand(muted));
    private readonly _requestPausedCommand = command<boolean>((paused) => this.onExecuteRequestPausedCommand(paused));
    private readonly _requestAssistantMutedCommand = command<boolean>((muted) => this.onExecuteRequestAssistantMutedCommand(muted));
    private readonly _stopAssistantCommand = command<void>(() => this.onExecuteStopAssistantCommand());
    private readonly _endCommand = command<void>(() => this.onExecuteEndCommand());
    private readonly _restartCommand = command<void>(() => this.onExecuteRestartCommand());
    private readonly _runSecondaryActionCommand = command<void>(() => this._lastRequest.set('The secondary Captions action belongs to the host.'));
    private readonly _reportPromptCommand = command<unknown>((event) =>
        this._recorderFeedback.set(`promptSubmitted reported "${mapAiRailPromptSubmittedEvent(event)}".`),
    );
    private readonly _reportTranscriptCommand = command<string>((transcript) =>
        this._recorderFeedback.set(`ngpVoiceRecorderTranscribed reported: ${transcript}`),
    );
    private readonly _reportRecorderFailureCommand = command<unknown>((error) =>
        this._recorderFeedback.set(`ngpVoiceRecorderFailed reported: ${error instanceof Error ? error.message : String(error)}`),
    );

    /**
     * The pending simulated end of the session, if any.
     */
    private _ending: Subscription | null = null;

    // #endregion

    // #region Ctor

    /**
     * Cancels a pending simulated end when the page is destroyed.
     */
    public constructor() {
        super();
        this._destroyRef.onDestroy(() => this._ending?.unsubscribe());
    }

    // #endregion

    // #region Properties

    /**
     * The copy of the controls.
     */
    public get labels(): IVoiceSessionControlLabels {
        return VOICE_SESSION_LABELS;
    }

    /**
     * The icons of the assistant audio action, unmuted and muted.
     */
    public get assistantIcons(): readonly [string, string] {
        return ASSISTANT_ICONS;
    }

    /**
     * The selectable layouts.
     */
    public get layouts(): ReadonlyArray<IVoiceSessionOption<'panel' | 'inline'>> {
        return LAYOUTS;
    }

    /**
     * The selectable end activations.
     */
    public get endActivations(): ReadonlyArray<IVoiceSessionOption<'hold' | 'click'>> {
        return END_ACTIVATIONS;
    }

    /**
     * The selectable assistant audio availabilities.
     */
    public get availabilities(): ReadonlyArray<IVoiceSessionOption<AudioAvailability>> {
        return AVAILABILITIES;
    }

    /**
     * The selectable variants of inactive toggle actions.
     */
    public get inactiveVariants(): ReadonlyArray<IVoiceSessionOption<Variant>> {
        return INACTIVE_VARIANTS;
    }

    /**
     * Whether the microphone is muted.
     */
    public get microphoneMuted(): Signal<boolean> {
        return this._microphoneMuted.asReadonly();
    }

    /**
     * Whether the session is paused.
     */
    public get paused(): Signal<boolean> {
        return this._paused.asReadonly();
    }

    /**
     * Whether the assistant is speaking.
     */
    public get assistantSpeaking(): Signal<boolean> {
        return this._assistantSpeaking.asReadonly();
    }

    /**
     * Whether the assistant audio is muted.
     */
    public get assistantMuted(): Signal<boolean> {
        return this._assistantMuted.asReadonly();
    }

    /**
     * Whether every control is disabled.
     */
    public get disabled(): Signal<boolean> {
        return this._disabled.asReadonly();
    }

    /**
     * Whether an end request is being processed.
     */
    public get endBusy(): Signal<boolean> {
        return this._endBusy.asReadonly();
    }

    /**
     * The layout of the second section.
     */
    public get layout(): Signal<'panel' | 'inline'> {
        return this._layout.asReadonly();
    }

    /**
     * How the end action of the second section is activated.
     */
    public get endActivation(): Signal<'hold' | 'click'> {
        return this._endActivation.asReadonly();
    }

    /**
     * The assistant audio availability of the second section.
     */
    public get availability(): Signal<AudioAvailability> {
        return this._availability.asReadonly();
    }

    /**
     * The variant of inactive toggle actions in the second section.
     */
    public get inactiveVariant(): Signal<Variant> {
        return this._inactiveVariant.asReadonly();
    }

    /**
     * Whether the second section uses compact sizes.
     */
    public get compact(): Signal<boolean> {
        return this._compact.asReadonly();
    }

    /**
     * Whether the second section offers pause and resume.
     */
    public get canPause(): Signal<boolean> {
        return this._canPause.asReadonly();
    }

    /**
     * Whether the second section offers the end action.
     */
    public get canEnd(): Signal<boolean> {
        return this._canEnd.asReadonly();
    }

    /**
     * Whether the second section renders the assistant audio actions.
     */
    public get showAssistantControl(): Signal<boolean> {
        return this._showAssistantControl.asReadonly();
    }

    /**
     * Whether the second section projects a secondary host action.
     */
    public get secondaryAction(): Signal<boolean> {
        return this._secondaryAction.asReadonly();
    }

    /**
     * Whether the recorder tool may start a new recording.
     */
    public get recorderEnabled(): Signal<boolean> {
        return this._recorderEnabled.asReadonly();
    }

    /**
     * Whether the session has ended.
     */
    public get ended(): Signal<boolean> {
        return this._ended.asReadonly();
    }

    /**
     * Describes the transition the controls requested last.
     */
    public get lastRequest(): Signal<string> {
        return this._lastRequest.asReadonly();
    }

    /**
     * Describes the last transcript, failure or submission of the third section.
     */
    public get recorderFeedback(): Signal<string> {
        return this._recorderFeedback.asReadonly();
    }

    /**
     * The orb state that matches the session.
     */
    public get orbState(): Signal<AudioActivityState> {
        return this._orbState;
    }

    /**
     * The orb level that matches the session.
     */
    public get orbLevel(): Signal<number> {
        return this._orbLevel;
    }

    /**
     * The orb icon that matches the session.
     */
    public get orbIcon(): Signal<string> {
        return this._orbIcon;
    }

    /**
     * The assistant audio availability as the controls receive it.
     */
    public get assistantAudioAvailable(): Signal<boolean | undefined> {
        return this._assistantAudioAvailable;
    }

    /**
     * Mutes or unmutes the microphone from the toggle.
     */
    public get setMicrophoneMutedCommand(): Command<boolean> {
        return this._setMicrophoneMutedCommand;
    }

    /**
     * Pauses or resumes the session from the toggle.
     */
    public get setPausedCommand(): Command<boolean> {
        return this._setPausedCommand;
    }

    /**
     * Lets the assistant speak or stop from the toggle.
     */
    public get setAssistantSpeakingCommand(): Command<boolean> {
        return this._setAssistantSpeakingCommand;
    }

    /**
     * Mutes or unmutes the assistant audio from the toggle.
     */
    public get setAssistantMutedCommand(): Command<boolean> {
        return this._setAssistantMutedCommand;
    }

    /**
     * Disables or enables every control.
     */
    public get setDisabledCommand(): Command<boolean> {
        return this._setDisabledCommand;
    }

    /**
     * Marks an end request as being processed or not.
     */
    public get setEndBusyCommand(): Command<boolean> {
        return this._setEndBusyCommand;
    }

    /**
     * Chooses the layout of the second section.
     */
    public get selectLayoutCommand(): Command<'panel' | 'inline'> {
        return this._selectLayoutCommand;
    }

    /**
     * Chooses how the end action of the second section is activated.
     */
    public get selectEndActivationCommand(): Command<'hold' | 'click'> {
        return this._selectEndActivationCommand;
    }

    /**
     * Chooses the assistant audio availability of the second section.
     */
    public get selectAvailabilityCommand(): Command<AudioAvailability> {
        return this._selectAvailabilityCommand;
    }

    /**
     * Chooses the variant of inactive toggle actions in the second section.
     */
    public get selectInactiveVariantCommand(): Command<Variant> {
        return this._selectInactiveVariantCommand;
    }

    /**
     * Turns the compact sizes of the second section on or off.
     */
    public get setCompactCommand(): Command<boolean> {
        return this._setCompactCommand;
    }

    /**
     * Offers or withholds pause and resume in the second section.
     */
    public get setCanPauseCommand(): Command<boolean> {
        return this._setCanPauseCommand;
    }

    /**
     * Offers or withholds the end action in the second section.
     */
    public get setCanEndCommand(): Command<boolean> {
        return this._setCanEndCommand;
    }

    /**
     * Shows or hides the assistant audio actions of the second section.
     */
    public get setShowAssistantControlCommand(): Command<boolean> {
        return this._setShowAssistantControlCommand;
    }

    /**
     * Shows or hides the secondary host action of the second section.
     */
    public get setSecondaryActionCommand(): Command<boolean> {
        return this._setSecondaryActionCommand;
    }

    /**
     * Allows or prevents new recordings of the recorder tool.
     */
    public get setRecorderEnabledCommand(): Command<boolean> {
        return this._setRecorderEnabledCommand;
    }

    /**
     * Grants the microphone state the controls requested.
     */
    public get requestMicrophoneMutedCommand(): Command<boolean> {
        return this._requestMicrophoneMutedCommand;
    }

    /**
     * Grants the pause state the controls requested.
     */
    public get requestPausedCommand(): Command<boolean> {
        return this._requestPausedCommand;
    }

    /**
     * Grants the assistant audio state the controls requested.
     */
    public get requestAssistantMutedCommand(): Command<boolean> {
        return this._requestAssistantMutedCommand;
    }

    /**
     * Interrupts the simulated assistant answer.
     */
    public get stopAssistantCommand(): Command<void> {
        return this._stopAssistantCommand;
    }

    /**
     * Ends the simulated session after a short delay.
     */
    public get endCommand(): Command<void> {
        return this._endCommand;
    }

    /**
     * Starts a new simulated session.
     */
    public get restartCommand(): Command<void> {
        return this._restartCommand;
    }

    /**
     * Reports that the secondary host action ran.
     */
    public get runSecondaryActionCommand(): Command<void> {
        return this._runSecondaryActionCommand;
    }

    /**
     * Reports the text the prompt box submitted.
     */
    public get reportPromptCommand(): Command<unknown> {
        return this._reportPromptCommand;
    }

    /**
     * Reports the transcript the recorder appended.
     */
    public get reportTranscriptCommand(): Command<string> {
        return this._reportTranscriptCommand;
    }

    /**
     * Reports a recorder or transcription failure.
     */
    public get reportRecorderFailureCommand(): Command<unknown> {
        return this._reportRecorderFailureCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteRequestMicrophoneMutedCommand(muted: boolean): void {
        this._microphoneMuted.set(muted);
        this._lastRequest.set(`microphoneMutedChange requested ${muted ? 'muted' : 'unmuted'}.`);
    }

    private onExecuteRequestPausedCommand(paused: boolean): void {
        this._paused.set(paused);
        this._lastRequest.set(`pausedChange requested ${paused ? 'paused' : 'resumed'}.`);
    }

    private onExecuteRequestAssistantMutedCommand(muted: boolean): void {
        this._assistantMuted.set(muted);
        this._lastRequest.set(`assistantMutedChange requested ${muted ? 'muted' : 'unmuted'}.`);
    }

    private onExecuteStopAssistantCommand(): void {
        this._assistantSpeaking.set(false);
        this._lastRequest.set('assistantStopRequested: the answer was interrupted.');
    }

    private onExecuteEndCommand(): void {
        this._lastRequest.set('endRequested: ending the session …');
        this._endBusy.set(true);
        this._ending?.unsubscribe();
        this._ending = timer(ENDING_IN_MILLISECONDS).subscribe(() => {
            this._endBusy.set(false);
            this._ended.set(true);
            this._lastRequest.set('endRequested: the session has ended.');
        });
    }

    private onExecuteRestartCommand(): void {
        this._ended.set(false);
        this._paused.set(false);
        this._microphoneMuted.set(false);
        this._assistantSpeaking.set(true);
        this._lastRequest.set('A new session started.');
    }

    // #endregion
}
