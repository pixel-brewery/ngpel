// #region Imports

import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { BannerComponent } from '@pixel-brewery/mosaik-elements-angular/components/banner';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import type { Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import {
    AudioActivityOrbComponent,
    AudioSignalQualityIndicatorComponent,
    ImmersiveSessionOrbAnchorDirective,
    ImmersiveSessionShellComponent,
    VoiceSessionControlsComponent,
    type AudioActivityState,
    type ImmersiveSessionPhase,
    type ImmersiveSessionRailState,
} from '@pixel-brewery/ngpel-ui';
import { Subscription, timer } from 'rxjs';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { VOICE_SESSION_LABELS } from '../voice-session/VOICE_SESSION_LABELS';
import { SESSION_NOTES } from './SESSION_NOTES';

// #endregion

const CONNECTING_IN_MILLISECONDS = 1500;

/**
 * How the page attaches the rail: through `railOpen` alone (`open`, `removed`) or through an explicit `railState`.
 */
type RailMode = 'open' | 'removed' | ImmersiveSessionRailState;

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
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AudioActivityOrbComponent,
        AudioSignalQualityIndicatorComponent,
        BannerComponent,
        ButtonComponent,
        CardComponent,
        ChipComponent,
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
    template: `
        <app-demo-page
            heading="Immersive session"
            description="A full-surface shell for voice and video sessions. The host controls the phase, the rail, the overlay and every projected action; the shell owns the layout, the phase transitions, the rail attachment and modal focus. It adapts to its container, not to the viewport: here it fills a frame of the page, and Narrow frame shows its narrow layout on a wide screen."
        >
            <app-demo-section
                heading="1. Session shell"
                description="Start session moves from preparation through connecting to live; End session asks for confirmation in the overlay and completes the session; the phase segment sets a phase directly. In the orb layout the orb moves from its anchor in the preparation step to the center of the stage. Open and Removed drive the rail through railOpen; Closed, Preview and Pinned set railState, which keeps the rail content while closed; the rail shows only while live. Modal traps keyboard focus in the frame and registers it with the page's modal layer; idle fading dims the controls after a few seconds without pointer movement on devices with hover."
            >
                <mosaik-segment appDemoControls aria-label="Phase">
                    @for (option of phases; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="phase() === option.value"
                            (checked)="setPhase(option.value)"
                        />
                    }
                </mosaik-segment>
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
                <mosaik-segment appDemoControls aria-label="Rail">
                    @for (option of railModes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="railMode() === option.value"
                            (checked)="railMode.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Rail width">
                    @for (option of railWidths; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="railWidth() === option.value"
                            (checked)="railWidth.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Notification"
                    [isChecked]="notification()"
                    (checked)="notification.set(true)"
                    (unchecked)="notification.set(false)"
                />
                <mosaik-toggle-switch appDemoControls label="Modal" [isChecked]="modal()" (checked)="modal.set(true)" (unchecked)="modal.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Fade idle controls"
                    [isChecked]="idle()"
                    (checked)="idle.set(true)"
                    (unchecked)="idle.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Overlay"
                    [isChecked]="overlayOpen()"
                    (checked)="overlayOpen.set(true)"
                    (unchecked)="overlayOpen.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Narrow frame"
                    [isChecked]="narrowFrame()"
                    (checked)="narrowFrame.set(true)"
                    (unchecked)="narrowFrame.set(false)"
                />
                <mosaik-text [text]="events()" [readonly]="true" [wrap]="true" />
                <div class="h-[44rem] w-full min-w-0 overflow-hidden" [class.max-w-120]="narrowFrame()">
                    <ngp-immersive-session-shell
                        ariaLabel="Spring release review"
                        railAriaLabel="Session notes"
                        overlayAriaLabel="End the session"
                        [phase]="phase()"
                        [layout]="layout()"
                        [railOpen]="railMode() === 'open'"
                        [railState]="railState()"
                        [railWidth]="railWidth()"
                        [modal]="modal()"
                        [registerModalLayer]="registerModalLayer"
                        [idleEnabled]="idle()"
                        [overlayOpen]="overlayOpen()"
                        (overlayDismissed)="onOverlayDismissed()"
                    >
                        @if (notification()) {
                            <mosaik-banner
                                ngpImmersiveSessionNotification
                                [isOpen]="true"
                                appearance="soft"
                                variant="warning"
                                icon="warning"
                                header="The connection is unstable; audio may lag behind."
                            />
                        }
                        <div ngpImmersiveSessionHeader class="flex min-w-0 items-center gap-3">
                            <mosaik-text text="Spring release review" [truncate]="true" />
                            <mosaik-chip [label]="phaseLabel()" size="small" appearance="soft" [variant]="phaseVariant()" />
                        </div>
                        <ngp-audio-signal-quality-indicator ngpImmersiveSessionStatus quality="good" label="Good signal" [descriptionVisible]="false" />

                        <div ngpImmersiveSessionPreflight class="flex min-w-0 flex-col items-center gap-4">
                            <mosaik-text text="Ready when you are" />
                            <mosaik-text
                                text="Katherine Johnson and the assistant will join. Check your microphone, then start."
                                [wrap]="true"
                                [readonly]="true"
                            />
                            <div ngpImmersiveSessionOrbAnchor class="h-32 w-32">
                                @if (layout() === 'standard') {
                                    <ngp-audio-activity-orb ariaLabel="Microphone preview" state="idle" [size]="128" [waveformVisible]="false" />
                                }
                            </div>
                            <mosaik-button label="Start session" icon="play" variant="primary" appearance="solid" (click)="start()" />
                        </div>

                        <div ngpImmersiveSessionOrb class="h-full w-full">
                            <ngp-audio-activity-orb
                                [ariaLabel]="'Session: ' + orbState()"
                                [state]="orbState()"
                                [activityLevel]="orbLevel()"
                                size="100%"
                                [iconName]="orbIcon()"
                            />
                        </div>

                        <div ngpImmersiveSessionStage class="flex min-w-0 flex-col items-center gap-4">
                            @if (layout() === 'standard') {
                                <ngp-audio-activity-orb
                                    [ariaLabel]="'Session: ' + orbState()"
                                    [state]="orbState()"
                                    [activityLevel]="orbLevel()"
                                    [size]="208"
                                    [iconName]="orbIcon()"
                                />
                            }
                            @if (phase() === 'completed') {
                                <mosaik-text text="The session is complete. The notes are saved to the project." [wrap]="true" />
                                <mosaik-button label="Prepare a new session" icon="redo" appearance="soft" (click)="setPhase('preflight')" />
                            } @else if (phase() === 'connecting') {
                                <mosaik-text text="Connecting …" [readonly]="true" />
                            } @else {
                                <mosaik-text text="Katherine Johnson: let us walk through the launch checklist first." [wrap]="true" />
                            }
                        </div>

                        <mosaik-card ngpImmersiveSessionAside header="Agenda" content="1. Launch checklist · 2. Search rollout · 3. Capacity estimate" />

                        <mosaik-button ngpImmersiveSessionRailHandle label="Notes" icon="panel-right" appearance="soft" (click)="railMode.set('pinned')" />

                        <div ngpImmersiveSessionRail class="flex min-w-0 flex-col gap-3">
                            <div class="flex min-w-0 items-center justify-between gap-2">
                                <mosaik-text text="Notes" />
                                <mosaik-button label="Close notes" icon="close" appearance="plain" size="small" (click)="railMode.set('closed')" />
                            </div>
                            @for (note of notes; track note) {
                                <mosaik-text [text]="note" [wrap]="true" [readonly]="true" />
                            }
                        </div>

                        <ngp-voice-session-controls
                            ngpImmersiveSessionFooter
                            layout="inline"
                            endActivation="click"
                            [labels]="labels"
                            [microphoneMuted]="microphoneMuted()"
                            [paused]="paused()"
                            [assistantSpeaking]="assistantSpeaking()"
                            [assistantMuteIconNames]="assistantIcons"
                            assistantStopIconName="stop"
                            [disabled]="phase() !== 'live'"
                            (microphoneMutedChange)="microphoneMuted.set($event)"
                            (pausedChange)="paused.set($event)"
                            (assistantStopRequested)="assistantSpeaking.set(false)"
                            (endRequested)="overlayOpen.set(true)"
                        />

                        <mosaik-text ngpImmersiveSessionCaption text="Let us walk through the launch checklist first." [wrap]="true" />

                        <mosaik-card ngpImmersiveSessionOverlay header="End the session?" content="The notes stay in the project; the recording is discarded.">
                            <div class="flex min-w-0 justify-end gap-2 p-4">
                                <mosaik-button label="Keep talking" appearance="plain" (click)="onOverlayDismissed()" />
                                <mosaik-button label="End session" variant="danger" appearance="solid" (click)="complete()" />
                            </div>
                        </mosaik-card>
                    </ngp-immersive-session-shell>
                </div>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class ImmersiveSessionPageComponent {
    // #region Fields

    /**
     * Ends the pending simulated connection when the page is left.
     */
    private readonly _destroyRef = inject(DestroyRef);

    /**
     * The pending simulated connection, if any.
     */
    private _connecting: Subscription | null = null;

    // #endregion

    // #region Ctor

    /**
     * Cancels a pending simulated connection when the page is destroyed.
     */
    public constructor() {
        this._destroyRef.onDestroy(() => this._connecting?.unsubscribe());
    }

    // #endregion

    // #region Properties

    /**
     * The selectable phases.
     */
    protected readonly phases: ReadonlyArray<{ readonly value: ImmersiveSessionPhase; readonly label: string }> = [
        { value: 'preflight', label: 'Preparation' },
        { value: 'connecting', label: 'Connecting' },
        { value: 'live', label: 'Live' },
        { value: 'completed', label: 'Completed' },
    ];

    /**
     * The selectable layouts.
     */
    protected readonly layouts: ReadonlyArray<{ readonly value: 'standard' | 'orb'; readonly label: string }> = [
        { value: 'standard', label: 'Standard' },
        { value: 'orb', label: 'Orb' },
    ];

    /**
     * The selectable rail attachments.
     */
    protected readonly railModes: ReadonlyArray<{ readonly value: RailMode; readonly label: string }> = [
        { value: 'open', label: 'Open' },
        { value: 'removed', label: 'Removed' },
        { value: 'closed', label: 'Closed' },
        { value: 'preview', label: 'Preview' },
        { value: 'pinned', label: 'Pinned' },
    ];

    /**
     * The selectable rail widths in pixels.
     */
    protected readonly railWidths: ReadonlyArray<{ readonly value: number; readonly label: string }> = [
        { value: 320, label: '320 px' },
        { value: 384, label: '384 px' },
        { value: 480, label: '480 px' },
    ];

    /**
     * The notes of the rail.
     */
    protected readonly notes = SESSION_NOTES;

    /**
     * The copy of the session controls in the footer.
     */
    protected readonly labels = VOICE_SESSION_LABELS;

    /**
     * The icons of the assistant audio action, unmuted and muted.
     */
    protected readonly assistantIcons: readonly [string, string] = ['volume', 'volume-off'];

    /**
     * The phase of the session.
     */
    protected readonly phase = signal<ImmersiveSessionPhase>('preflight');

    /**
     * The layout of the shell.
     */
    protected readonly layout = signal<'standard' | 'orb'>('standard');

    /**
     * Whether the notification slot shows a banner.
     */
    protected readonly notification = signal(false);

    /**
     * How the rail is attached.
     */
    protected readonly railMode = signal<RailMode>('open');

    /**
     * The explicit rail state, when the rail mode uses one.
     */
    protected readonly railState = computed<ImmersiveSessionRailState | undefined>(() => {
        const mode = this.railMode();
        return mode === 'open' || mode === 'removed' ? undefined : mode;
    });

    /**
     * The preferred rail width in pixels.
     */
    protected readonly railWidth = signal(384);

    /**
     * Whether the shell behaves as a modal dialog.
     */
    protected readonly modal = signal(false);

    /**
     * Whether the shell dims its controls while the pointer rests.
     */
    protected readonly idle = signal(false);

    /**
     * Whether the confirmation overlay is open.
     */
    protected readonly overlayOpen = signal(false);

    /**
     * Whether the frame of the shell is narrow, so the shell shows its narrow layout on a wide screen.
     */
    protected readonly narrowFrame = signal(false);

    /**
     * Describes the last event of the shell.
     */
    protected readonly events = signal('Switch on Modal or open the overlay to see the shell report back.');

    /**
     * Registers the modal shell with the page's own modal layer and reports both steps.
     */
    protected readonly registerModalLayer = (host: HTMLElement): (() => void) => {
        this.events.set(`registerModalLayer received the <${host.localName}> host as a modal layer.`);
        return () => this.events.set('The modal layer registration was released.');
    };

    /**
     * Whether the microphone in the footer is muted.
     */
    protected readonly microphoneMuted = signal(false);

    /**
     * Whether the session in the footer is paused.
     */
    protected readonly paused = signal(false);

    /**
     * Whether the assistant is speaking.
     */
    protected readonly assistantSpeaking = signal(true);

    /**
     * The orb state that matches the session.
     */
    protected readonly orbState = computed<AudioActivityState>(() => {
        switch (this.phase()) {
            case 'preflight':
                return 'idle';
            case 'connecting':
                return 'thinking';
            case 'completed':
                return 'completed';
            default:
                return this.paused() ? 'paused' : this.assistantSpeaking() ? 'speaking' : this.microphoneMuted() ? 'idle' : 'listening';
        }
    });

    /**
     * The orb level that matches the session.
     */
    protected readonly orbLevel = computed(() => (this.orbState() === 'speaking' ? 0.7 : this.orbState() === 'listening' ? 0.4 : 0));

    /**
     * The orb icon that matches the session.
     */
    protected readonly orbIcon = computed(() => (this.orbState() === 'speaking' ? 'volume' : 'microphone'));

    /**
     * The label of the phase chip in the header.
     */
    protected readonly phaseLabel = computed(() => this.phases.find((option) => option.value === this.phase())?.label ?? '');

    /**
     * The variant of the phase chip in the header.
     */
    protected readonly phaseVariant = computed<Variant>(() => {
        switch (this.phase()) {
            case 'live':
                return 'success';
            case 'connecting':
                return 'info';
            default:
                return 'neutral';
        }
    });

    // #endregion

    // #region Methods

    /**
     * Sets a phase directly and cancels a pending connection.
     */
    protected setPhase(phase: ImmersiveSessionPhase): void {
        this._connecting?.unsubscribe();
        this.phase.set(phase);
    }

    /**
     * Connects the session and goes live after a short delay.
     */
    protected start(): void {
        this.setPhase('connecting');
        this.assistantSpeaking.set(true);
        this.paused.set(false);
        this._connecting = timer(CONNECTING_IN_MILLISECONDS).subscribe(() => this.phase.set('live'));
    }

    /**
     * Closes the overlay after a dismissal request.
     */
    protected onOverlayDismissed(): void {
        this.overlayOpen.set(false);
        this.events.set('overlayDismissed requested to close the overlay.');
    }

    /**
     * Completes the session from the confirmation overlay.
     */
    protected complete(): void {
        this.overlayOpen.set(false);
        this.setPhase('completed');
        this.events.set('The session was completed from the overlay.');
    }

    // #endregion
}
