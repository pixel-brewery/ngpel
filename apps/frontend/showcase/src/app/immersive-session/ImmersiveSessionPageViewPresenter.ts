// #region Imports

import { computed, DestroyRef, inject, Injectable, signal, type Signal } from '@angular/core';
import type { Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import type { AudioActivityState, ImmersiveSessionPhase, ImmersiveSessionRailState, IVoiceSessionControlLabels } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { timer, type Subscription } from 'rxjs';
import { VOICE_SESSION_LABELS } from '../voice-session/VOICE_SESSION_LABELS';
import type { RailMode } from './RailMode';
import { SESSION_NOTES } from './SESSION_NOTES';

// #endregion

const CONNECTING_IN_MILLISECONDS = 1500;

const PHASES: ReadonlyArray<{ readonly value: ImmersiveSessionPhase; readonly label: string }> = [
    { value: 'preflight', label: 'Preparation' },
    { value: 'connecting', label: 'Connecting' },
    { value: 'live', label: 'Live' },
    { value: 'completed', label: 'Completed' },
];

const LAYOUTS: ReadonlyArray<{ readonly value: 'standard' | 'orb'; readonly label: string }> = [
    { value: 'standard', label: 'Standard' },
    { value: 'orb', label: 'Orb' },
];

const RAIL_MODES: ReadonlyArray<{ readonly value: RailMode; readonly label: string }> = [
    { value: 'open', label: 'Open' },
    { value: 'removed', label: 'Removed' },
    { value: 'closed', label: 'Closed' },
    { value: 'preview', label: 'Preview' },
    { value: 'pinned', label: 'Pinned' },
];

const RAIL_WIDTHS: ReadonlyArray<{ readonly value: number; readonly label: string }> = [
    { value: 320, label: '320 px' },
    { value: 384, label: '384 px' },
    { value: 480, label: '480 px' },
];

const ASSISTANT_ICONS: readonly [string, string] = ['volume', 'volume-off'];

/**
 * The state of the immersive session page: the phase, layout, rail and overlay of the shell, the session controls in
 * its footer and the simulated connection.
 */
@Injectable()
export class ImmersiveSessionPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _phase = signal<ImmersiveSessionPhase>('preflight');
    private readonly _layout = signal<'standard' | 'orb'>('standard');
    private readonly _notification = signal(false);
    private readonly _railMode = signal<RailMode>('open');
    private readonly _railWidth = signal(384);
    private readonly _modal = signal(false);
    private readonly _idle = signal(false);
    private readonly _overlayOpen = signal(false);
    private readonly _narrowFrame = signal(false);
    private readonly _events = signal('Switch on Modal or open the overlay to see the shell report back.');
    private readonly _microphoneMuted = signal(false);
    private readonly _paused = signal(false);
    private readonly _assistantSpeaking = signal(true);
    private readonly _railState = computed<ImmersiveSessionRailState | undefined>(() => {
        const mode = this._railMode();
        return mode === 'open' || mode === 'removed' ? undefined : mode;
    });
    private readonly _orbState = computed<AudioActivityState>(() => {
        switch (this._phase()) {
            case 'preflight':
                return 'idle';
            case 'connecting':
                return 'thinking';
            case 'completed':
                return 'completed';
            default:
                return this._paused() ? 'paused' : this._assistantSpeaking() ? 'speaking' : this._microphoneMuted() ? 'idle' : 'listening';
        }
    });
    private readonly _orbLevel = computed(() => (this._orbState() === 'speaking' ? 0.7 : this._orbState() === 'listening' ? 0.4 : 0));
    private readonly _orbIcon = computed(() => (this._orbState() === 'speaking' ? 'volume' : 'microphone'));
    private readonly _phaseLabel = computed(() => PHASES.find((option) => option.value === this._phase())?.label ?? '');
    private readonly _phaseVariant = computed<Variant>(() => {
        switch (this._phase()) {
            case 'live':
                return 'success';
            case 'connecting':
                return 'info';
            default:
                return 'neutral';
        }
    });
    private readonly _registerModalLayer = (host: HTMLElement): (() => void) => {
        this._events.set(`registerModalLayer received the <${host.localName}> host as a modal layer.`);
        return () => this._events.set('The modal layer registration was released.');
    };
    private readonly _selectPhaseCommand = command<ImmersiveSessionPhase>((phase) => this.setPhase(phase));
    private readonly _selectLayoutCommand = command<'standard' | 'orb'>((layout) => this._layout.set(layout));
    private readonly _selectRailModeCommand = command<RailMode>((mode) => this._railMode.set(mode));
    private readonly _selectRailWidthCommand = command<number>((width) => this._railWidth.set(width));
    private readonly _setNotificationCommand = command<boolean>((notification) => this._notification.set(notification));
    private readonly _setModalCommand = command<boolean>((modal) => this._modal.set(modal));
    private readonly _setIdleCommand = command<boolean>((idle) => this._idle.set(idle));
    private readonly _setOverlayOpenCommand = command<boolean>((open) => this._overlayOpen.set(open));
    private readonly _setNarrowFrameCommand = command<boolean>((narrow) => this._narrowFrame.set(narrow));
    private readonly _setMicrophoneMutedCommand = command<boolean>((muted) => this._microphoneMuted.set(muted));
    private readonly _setPausedCommand = command<boolean>((paused) => this._paused.set(paused));
    private readonly _stopAssistantCommand = command<void>(() => this._assistantSpeaking.set(false));
    private readonly _startCommand = command<void>(() => this.onExecuteStartCommand());
    private readonly _dismissOverlayCommand = command<void>(() => this.onExecuteDismissOverlayCommand());
    private readonly _completeCommand = command<void>(() => this.onExecuteCompleteCommand());
    private _connecting: Subscription | null = null;

    // #endregion

    // #region Ctor

    /**
     * Cancels a pending simulated connection when the page is destroyed.
     */
    public constructor() {
        super();
        inject(DestroyRef).onDestroy(() => this._connecting?.unsubscribe());
    }

    // #endregion

    // #region Properties

    /**
     * The selectable phases.
     */
    public get phases(): ReadonlyArray<{ readonly value: ImmersiveSessionPhase; readonly label: string }> {
        return PHASES;
    }

    /**
     * The selectable layouts.
     */
    public get layouts(): ReadonlyArray<{ readonly value: 'standard' | 'orb'; readonly label: string }> {
        return LAYOUTS;
    }

    /**
     * The selectable rail attachments.
     */
    public get railModes(): ReadonlyArray<{ readonly value: RailMode; readonly label: string }> {
        return RAIL_MODES;
    }

    /**
     * The selectable rail widths in pixels.
     */
    public get railWidths(): ReadonlyArray<{ readonly value: number; readonly label: string }> {
        return RAIL_WIDTHS;
    }

    /**
     * The notes of the rail.
     */
    public get notes(): ReadonlyArray<string> {
        return SESSION_NOTES;
    }

    /**
     * The copy of the session controls in the footer.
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
     * The phase of the session.
     */
    public get phase(): Signal<ImmersiveSessionPhase> {
        return this._phase.asReadonly();
    }

    /**
     * The layout of the shell.
     */
    public get layout(): Signal<'standard' | 'orb'> {
        return this._layout.asReadonly();
    }

    /**
     * Whether the notification slot shows a banner.
     */
    public get notification(): Signal<boolean> {
        return this._notification.asReadonly();
    }

    /**
     * How the rail is attached.
     */
    public get railMode(): Signal<RailMode> {
        return this._railMode.asReadonly();
    }

    /**
     * The explicit rail state, when the rail mode uses one.
     */
    public get railState(): Signal<ImmersiveSessionRailState | undefined> {
        return this._railState;
    }

    /**
     * The preferred rail width in pixels.
     */
    public get railWidth(): Signal<number> {
        return this._railWidth.asReadonly();
    }

    /**
     * Whether the shell behaves as a modal dialog.
     */
    public get modal(): Signal<boolean> {
        return this._modal.asReadonly();
    }

    /**
     * Whether the shell dims its controls while the pointer rests.
     */
    public get idle(): Signal<boolean> {
        return this._idle.asReadonly();
    }

    /**
     * Whether the confirmation overlay is open.
     */
    public get overlayOpen(): Signal<boolean> {
        return this._overlayOpen.asReadonly();
    }

    /**
     * Whether the frame of the shell is narrow, so the shell shows its narrow layout on a wide screen.
     */
    public get narrowFrame(): Signal<boolean> {
        return this._narrowFrame.asReadonly();
    }

    /**
     * Describes the last event of the shell.
     */
    public get events(): Signal<string> {
        return this._events.asReadonly();
    }

    /**
     * Registers the modal shell with the page's own modal layer and reports both steps.
     */
    public get registerModalLayer(): (host: HTMLElement) => () => void {
        return this._registerModalLayer;
    }

    /**
     * Whether the microphone in the footer is muted.
     */
    public get microphoneMuted(): Signal<boolean> {
        return this._microphoneMuted.asReadonly();
    }

    /**
     * Whether the session in the footer is paused.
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
     * The label of the phase chip in the header.
     */
    public get phaseLabel(): Signal<string> {
        return this._phaseLabel;
    }

    /**
     * The variant of the phase chip in the header.
     */
    public get phaseVariant(): Signal<Variant> {
        return this._phaseVariant;
    }

    /**
     * Sets a phase directly and cancels a pending connection.
     */
    public get selectPhaseCommand(): Command<ImmersiveSessionPhase> {
        return this._selectPhaseCommand;
    }

    /**
     * Chooses the layout of the shell.
     */
    public get selectLayoutCommand(): Command<'standard' | 'orb'> {
        return this._selectLayoutCommand;
    }

    /**
     * Chooses how the rail is attached.
     */
    public get selectRailModeCommand(): Command<RailMode> {
        return this._selectRailModeCommand;
    }

    /**
     * Chooses the preferred rail width.
     */
    public get selectRailWidthCommand(): Command<number> {
        return this._selectRailWidthCommand;
    }

    /**
     * Shows or hides the notification banner.
     */
    public get setNotificationCommand(): Command<boolean> {
        return this._setNotificationCommand;
    }

    /**
     * Switches the modal behavior of the shell.
     */
    public get setModalCommand(): Command<boolean> {
        return this._setModalCommand;
    }

    /**
     * Switches idle fading.
     */
    public get setIdleCommand(): Command<boolean> {
        return this._setIdleCommand;
    }

    /**
     * Opens or closes the confirmation overlay.
     */
    public get setOverlayOpenCommand(): Command<boolean> {
        return this._setOverlayOpenCommand;
    }

    /**
     * Narrows or widens the frame of the shell.
     */
    public get setNarrowFrameCommand(): Command<boolean> {
        return this._setNarrowFrameCommand;
    }

    /**
     * Follows the microphone action of the footer controls.
     */
    public get setMicrophoneMutedCommand(): Command<boolean> {
        return this._setMicrophoneMutedCommand;
    }

    /**
     * Follows the pause action of the footer controls.
     */
    public get setPausedCommand(): Command<boolean> {
        return this._setPausedCommand;
    }

    /**
     * Stops the assistant from speaking.
     */
    public get stopAssistantCommand(): Command<void> {
        return this._stopAssistantCommand;
    }

    /**
     * Connects the session and goes live after a short delay.
     */
    public get startCommand(): Command<void> {
        return this._startCommand;
    }

    /**
     * Closes the overlay after a dismissal request.
     */
    public get dismissOverlayCommand(): Command<void> {
        return this._dismissOverlayCommand;
    }

    /**
     * Completes the session from the confirmation overlay.
     */
    public get completeCommand(): Command<void> {
        return this._completeCommand;
    }

    // #endregion

    // #region Methods

    private setPhase(phase: ImmersiveSessionPhase): void {
        this._connecting?.unsubscribe();
        this._phase.set(phase);
    }

    private onExecuteStartCommand(): void {
        this.setPhase('connecting');
        this._assistantSpeaking.set(true);
        this._paused.set(false);
        this._connecting = timer(CONNECTING_IN_MILLISECONDS).subscribe(() => this._phase.set('live'));
    }

    private onExecuteDismissOverlayCommand(): void {
        this._overlayOpen.set(false);
        this._events.set('overlayDismissed requested to close the overlay.');
    }

    private onExecuteCompleteCommand(): void {
        this._overlayOpen.set(false);
        this.setPhase('completed');
        this._events.set('The session was completed from the overlay.');
    }

    // #endregion
}
