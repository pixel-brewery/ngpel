// #region Imports

import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { PromptBoxComponent, PromptBoxVoiceRecorderToolComponent } from '@pixel-brewery/mosaik-elements-angular/components/prompt-box';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import type { Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import {
    AudioActivityOrbComponent,
    mapAiRailPromptSubmittedEvent,
    VoiceRecorderDirective,
    VoiceSessionControlsComponent,
    type AudioActivityState,
} from '@pixel-brewery/ngpel-ui';
import { Subscription, timer } from 'rxjs';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { VOICE_SESSION_LABELS } from './VOICE_SESSION_LABELS';

// #endregion

const ENDING_IN_MILLISECONDS = 1500;

/**
 * Whether the host reports assistant audio as available, unavailable or not at all.
 */
type AudioAvailability = 'unset' | 'available' | 'unavailable';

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
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AudioActivityOrbComponent,
        ButtonComponent,
        CardComponent,
        ChipComponent,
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
    template: `
        <app-demo-page
            heading="Voice session"
            description="Controls for a long-running voice conversation and the bridge that dictates into a prompt box. The controls never change audio themselves: they request a transition and wait for the host to update their inputs."
        >
            <app-demo-section
                heading="1. Session states"
                description="Each toggle sets one input. Pressing a control requests the opposite state; this page grants every request, so the toggles follow. Hold the end action to end the session: the page answers after 1.5 seconds."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Microphone muted"
                    [isChecked]="microphoneMuted()"
                    (checked)="microphoneMuted.set(true)"
                    (unchecked)="microphoneMuted.set(false)"
                />
                <mosaik-toggle-switch appDemoControls label="Paused" [isChecked]="paused()" (checked)="paused.set(true)" (unchecked)="paused.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Assistant speaking"
                    [isChecked]="assistantSpeaking()"
                    (checked)="assistantSpeaking.set(true)"
                    (unchecked)="assistantSpeaking.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Assistant muted"
                    [isChecked]="assistantMuted()"
                    (checked)="assistantMuted.set(true)"
                    (unchecked)="assistantMuted.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Disabled"
                    [isChecked]="disabled()"
                    (checked)="disabled.set(true)"
                    (unchecked)="disabled.set(false)"
                />
                <mosaik-toggle-switch appDemoControls label="End busy" [isChecked]="endBusy()" (checked)="endBusy.set(true)" (unchecked)="endBusy.set(false)" />
                <mosaik-card class="w-full max-w-xl">
                    <div class="flex min-w-0 flex-col items-center gap-4 p-6">
                        <ngp-audio-activity-orb
                            [ariaLabel]="'Voice session: ' + orbState()"
                            [state]="orbState()"
                            [activityLevel]="orbLevel()"
                            [size]="176"
                            [iconName]="orbIcon()"
                        />
                        @if (ended()) {
                            <mosaik-text text="The session has ended." [readonly]="true" />
                            <mosaik-button label="Start a new session" icon="play" appearance="soft" (click)="restart()" />
                        } @else {
                            <ngp-voice-session-controls
                                [labels]="labels"
                                [microphoneMuted]="microphoneMuted()"
                                [paused]="paused()"
                                [assistantSpeaking]="assistantSpeaking()"
                                [assistantMuted]="assistantMuted()"
                                [disabled]="disabled()"
                                [endBusy]="endBusy()"
                                [assistantMuteIconNames]="assistantIcons"
                                assistantStopIconName="stop"
                                (microphoneMutedChange)="onMicrophoneMuted($event)"
                                (pausedChange)="onPaused($event)"
                                (assistantMutedChange)="onAssistantMuted($event)"
                                (assistantStopRequested)="onAssistantStop()"
                                (endRequested)="onEndRequested()"
                            />
                        }
                    </div>
                </mosaik-card>
                <mosaik-text [text]="lastRequest()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Presentation"
                description="The same session in another presentation: a self-contained panel or inline controls for an existing toolbar, compact sizes, a click instead of a hold to end, optional pause, end and assistant actions, and a slot for the host's own secondary actions. Assistant audio availability keeps the stop action mounted between answers."
            >
                <mosaik-segment appDemoControls aria-label="Layout">
                    @for (option of layouts; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="layout() === option.value"
                            (checked)="layout.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="End activation">
                    @for (option of endActivations; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="endActivation() === option.value"
                            (checked)="endActivation.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Assistant audio">
                    @for (option of availabilities; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="availability() === option.value"
                            (checked)="availability.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Inactive variant">
                    @for (option of inactiveVariants; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="inactiveVariant() === option.value"
                            (checked)="inactiveVariant.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch appDemoControls label="Compact" [isChecked]="compact()" (checked)="compact.set(true)" (unchecked)="compact.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Can pause"
                    [isChecked]="canPause()"
                    (checked)="canPause.set(true)"
                    (unchecked)="canPause.set(false)"
                />
                <mosaik-toggle-switch appDemoControls label="Can end" [isChecked]="canEnd()" (checked)="canEnd.set(true)" (unchecked)="canEnd.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Assistant actions"
                    [isChecked]="showAssistantControl()"
                    (checked)="showAssistantControl.set(true)"
                    (unchecked)="showAssistantControl.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Secondary action"
                    [isChecked]="secondaryAction()"
                    (checked)="secondaryAction.set(true)"
                    (unchecked)="secondaryAction.set(false)"
                />
                <div class="flex min-w-0 justify-center p-4">
                    <ngp-voice-session-controls
                        [labels]="labels"
                        [layout]="layout()"
                        [compact]="compact()"
                        [endActivation]="endActivation()"
                        [canPause]="canPause()"
                        [canEnd]="canEnd()"
                        [showAssistantControl]="showAssistantControl()"
                        [assistantAudioAvailable]="assistantAudioAvailable()"
                        [inactiveVariant]="inactiveVariant()"
                        [microphoneMuted]="microphoneMuted()"
                        [paused]="paused()"
                        [assistantSpeaking]="assistantSpeaking()"
                        [assistantMuted]="assistantMuted()"
                        [disabled]="disabled() || ended()"
                        [endBusy]="endBusy()"
                        [assistantMuteIconNames]="assistantIcons"
                        assistantStopIconName="stop"
                        (microphoneMutedChange)="onMicrophoneMuted($event)"
                        (pausedChange)="onPaused($event)"
                        (assistantMutedChange)="onAssistantMuted($event)"
                        (assistantStopRequested)="onAssistantStop()"
                        (endRequested)="onEndRequested()"
                    >
                        @if (secondaryAction()) {
                            <mosaik-button
                                ngpVoiceSessionControlsSecondary
                                label="Captions"
                                icon="text"
                                appearance="plain"
                                (click)="lastRequest.set('The secondary Captions action belongs to the host.')"
                            />
                        }
                    </ngp-voice-session-controls>
                </div>
            </app-demo-section>

            <app-demo-section
                heading="3. Dictation into a prompt box"
                description="The recorder tool of the prompt box records through the audio recorder of ngpel-core and appends the transcript to the prompt. This needs a real microphone: the browser asks for permission only when you press record, never when the page loads. Transcription uses the browser's speech recognition. The chips show the recorder state the directive exposes."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Recording enabled"
                    [isChecked]="recorderEnabled()"
                    (checked)="recorderEnabled.set(true)"
                    (unchecked)="recorderEnabled.set(false)"
                />
                <mosaik-prompt-box
                    class="w-full max-w-xl"
                    placeholder="Dictate or type a note about the Spring release"
                    [minRows]="3"
                    [maxRows]="8"
                    [showSubmitButton]="true"
                    (promptSubmitted)="onPromptSubmitted($event)"
                >
                    <mosaik-prompt-box-voice-recorder-tool
                        ngpVoiceRecorder
                        #recorder="ngpVoiceRecorder"
                        [ngpVoiceRecorderEnabled]="recorderEnabled()"
                        (ngpVoiceRecorderTranscribed)="recorderFeedback.set('ngpVoiceRecorderTranscribed reported: ' + $event)"
                        (ngpVoiceRecorderFailed)="onRecorderFailed($event)"
                    />
                </mosaik-prompt-box>
                <div class="flex min-w-0 flex-wrap gap-2">
                    <mosaik-chip label="Acquiring" size="small" appearance="soft" [variant]="recorder.isAcquiring() ? 'info' : 'neutral'" />
                    <mosaik-chip label="Recording" size="small" appearance="soft" [variant]="recorder.isRecording() ? 'danger' : 'neutral'" />
                    <mosaik-chip label="Transcribing" size="small" appearance="soft" [variant]="recorder.isTranscribing() ? 'highlight' : 'neutral'" />
                    <mosaik-chip label="Active" size="small" appearance="soft" [variant]="recorder.isActive() ? 'success' : 'neutral'" />
                </div>
                <mosaik-text [text]="recorderFeedback()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class VoiceSessionPageComponent {
    // #region Fields

    /**
     * Ends the pending simulated end of the session when the page is left.
     */
    private readonly _destroyRef = inject(DestroyRef);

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
        this._destroyRef.onDestroy(() => this._ending?.unsubscribe());
    }

    // #endregion

    // #region Properties

    /**
     * The copy of the controls.
     */
    protected readonly labels = VOICE_SESSION_LABELS;

    /**
     * The icons of the assistant audio action, unmuted and muted.
     */
    protected readonly assistantIcons: readonly [string, string] = ['volume', 'volume-off'];

    /**
     * The selectable layouts.
     */
    protected readonly layouts: ReadonlyArray<{ readonly value: 'panel' | 'inline'; readonly label: string }> = [
        { value: 'panel', label: 'Panel' },
        { value: 'inline', label: 'Inline' },
    ];

    /**
     * The selectable end activations.
     */
    protected readonly endActivations: ReadonlyArray<{ readonly value: 'hold' | 'click'; readonly label: string }> = [
        { value: 'hold', label: 'Hold to end' },
        { value: 'click', label: 'Click to end' },
    ];

    /**
     * The selectable assistant audio availabilities.
     */
    protected readonly availabilities: ReadonlyArray<{ readonly value: AudioAvailability; readonly label: string }> = [
        { value: 'unset', label: 'Not reported' },
        { value: 'available', label: 'Audio available' },
        { value: 'unavailable', label: 'Audio unavailable' },
    ];

    /**
     * The selectable variants of inactive toggle actions.
     */
    protected readonly inactiveVariants: ReadonlyArray<{ readonly value: Variant; readonly label: string }> = [
        { value: 'tertiary', label: 'Tertiary' },
        { value: 'neutral', label: 'Neutral' },
        { value: 'primary', label: 'Primary' },
    ];

    /**
     * Whether the microphone is muted.
     */
    protected readonly microphoneMuted = signal(false);

    /**
     * Whether the session is paused.
     */
    protected readonly paused = signal(false);

    /**
     * Whether the assistant is speaking.
     */
    protected readonly assistantSpeaking = signal(true);

    /**
     * Whether the assistant audio is muted.
     */
    protected readonly assistantMuted = signal(false);

    /**
     * Whether every control is disabled.
     */
    protected readonly disabled = signal(false);

    /**
     * Whether an end request is being processed.
     */
    protected readonly endBusy = signal(false);

    /**
     * Whether the session has ended.
     */
    protected readonly ended = signal(false);

    /**
     * Describes the transition the controls requested last.
     */
    protected readonly lastRequest = signal('Press a control to request a transition.');

    /**
     * The orb state that matches the session.
     */
    protected readonly orbState = computed<AudioActivityState>(() => {
        if (this.ended()) {
            return 'completed';
        }
        if (this.endBusy()) {
            return 'thinking';
        }
        if (this.paused()) {
            return 'paused';
        }
        if (this.assistantSpeaking()) {
            return 'speaking';
        }
        return this.microphoneMuted() ? 'idle' : 'listening';
    });

    /**
     * The orb level that matches the session.
     */
    protected readonly orbLevel = computed(() => (this.orbState() === 'speaking' ? 0.7 : this.orbState() === 'listening' ? 0.4 : 0));

    /**
     * The orb icon that matches the session.
     */
    protected readonly orbIcon = computed(() => (this.assistantSpeaking() ? 'volume' : 'microphone'));

    /**
     * The layout of the second section.
     */
    protected readonly layout = signal<'panel' | 'inline'>('inline');

    /**
     * How the end action of the second section is activated.
     */
    protected readonly endActivation = signal<'hold' | 'click'>('click');

    /**
     * The assistant audio availability of the second section.
     */
    protected readonly availability = signal<AudioAvailability>('unset');

    /**
     * The assistant audio availability as the controls receive it.
     */
    protected readonly assistantAudioAvailable = computed(() => (this.availability() === 'unset' ? undefined : this.availability() === 'available'));

    /**
     * The variant of inactive toggle actions in the second section.
     */
    protected readonly inactiveVariant = signal<Variant>('tertiary');

    /**
     * Whether the second section uses compact sizes.
     */
    protected readonly compact = signal(false);

    /**
     * Whether the second section offers pause and resume.
     */
    protected readonly canPause = signal(true);

    /**
     * Whether the second section offers the end action.
     */
    protected readonly canEnd = signal(true);

    /**
     * Whether the second section renders the assistant audio actions.
     */
    protected readonly showAssistantControl = signal(true);

    /**
     * Whether the second section projects a secondary host action.
     */
    protected readonly secondaryAction = signal(true);

    /**
     * Whether the recorder tool may start a new recording.
     */
    protected readonly recorderEnabled = signal(true);

    /**
     * Describes the last transcript, failure or submission of the third section.
     */
    protected readonly recorderFeedback = signal('Press the microphone in the prompt box to dictate.');

    // #endregion

    // #region Methods

    /**
     * Grants a requested microphone state.
     */
    protected onMicrophoneMuted(muted: boolean): void {
        this.microphoneMuted.set(muted);
        this.lastRequest.set(`microphoneMutedChange requested ${muted ? 'muted' : 'unmuted'}.`);
    }

    /**
     * Grants a requested pause state.
     */
    protected onPaused(paused: boolean): void {
        this.paused.set(paused);
        this.lastRequest.set(`pausedChange requested ${paused ? 'paused' : 'resumed'}.`);
    }

    /**
     * Grants a requested assistant audio state.
     */
    protected onAssistantMuted(muted: boolean): void {
        this.assistantMuted.set(muted);
        this.lastRequest.set(`assistantMutedChange requested ${muted ? 'muted' : 'unmuted'}.`);
    }

    /**
     * Interrupts the simulated assistant answer.
     */
    protected onAssistantStop(): void {
        this.assistantSpeaking.set(false);
        this.lastRequest.set('assistantStopRequested: the answer was interrupted.');
    }

    /**
     * Ends the simulated session after a short delay.
     */
    protected onEndRequested(): void {
        this.lastRequest.set('endRequested: ending the session …');
        this.endBusy.set(true);
        this._ending?.unsubscribe();
        this._ending = timer(ENDING_IN_MILLISECONDS).subscribe(() => {
            this.endBusy.set(false);
            this.ended.set(true);
            this.lastRequest.set('endRequested: the session has ended.');
        });
    }

    /**
     * Starts a new simulated session.
     */
    protected restart(): void {
        this.ended.set(false);
        this.paused.set(false);
        this.microphoneMuted.set(false);
        this.assistantSpeaking.set(true);
        this.lastRequest.set('A new session started.');
    }

    /**
     * Reports the text the prompt box submitted.
     */
    protected onPromptSubmitted(event: unknown): void {
        this.recorderFeedback.set(`promptSubmitted reported "${mapAiRailPromptSubmittedEvent(event)}".`);
    }

    /**
     * Reports a recorder or transcription failure.
     */
    protected onRecorderFailed(error: unknown): void {
        this.recorderFeedback.set(`ngpVoiceRecorderFailed reported: ${error instanceof Error ? error.message : String(error)}`);
    }

    // #endregion
}
