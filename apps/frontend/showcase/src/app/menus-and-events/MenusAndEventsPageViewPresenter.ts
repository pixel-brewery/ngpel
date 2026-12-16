// #region Imports

import { computed, DestroyRef, inject, Injectable, signal, type Signal } from '@angular/core';
import type { StopEventPropagationEventName } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IMenuItemChoice } from './IMenuItemChoice';
import type { IRowEvent } from './IRowEvent';
import { StopMode, type StopModeValue } from './StopMode';

// #endregion

const LOG_LIMIT = 14;
const COUNTDOWN_IN_SECONDS = 3;
const SECOND_IN_MILLISECONDS = 1000;
const PLAIN_ROW = 'Plain row';
const GUARDED_ROW = 'Guarded row';

const STOP_MODES: ReadonlyArray<{ readonly value: StopModeValue; readonly label: string }> = [
    { value: StopMode.All, label: 'All events' },
    { value: StopMode.Clicks, label: 'Clicks only' },
    { value: StopMode.Keyboard, label: 'Keyboard only' },
    { value: StopMode.Off, label: 'Off' },
];

const COLUMNS: ReadonlyArray<string> = ['To do', 'In progress', 'Done'];

/**
 * The state of the menus and events page: the configuration of the stop-propagation directive with the log of what
 * reached the rows, and the countdown after which both rows of the second section run their primary action.
 */
@Injectable()
export class MenusAndEventsPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _stopMode = signal<StopModeValue>(StopMode.All);
    private readonly _keyFilter = signal(false);
    private readonly _eventLog = signal<ReadonlyArray<string>>([]);
    private readonly _secondsLeft = signal(0);
    private readonly _plainOpenings = signal(0);
    private readonly _guardedOpenings = signal(0);
    private readonly _lastMenuItem = signal<string | undefined>(undefined);
    private readonly _stoppedEvents = computed<boolean | ReadonlyArray<StopEventPropagationEventName>>(() => {
        switch (this._stopMode()) {
            case StopMode.Clicks:
                return ['click', 'dblclick'];
            case StopMode.Keyboard:
                return ['keydown', 'keyup'];
            case StopMode.Off:
                return false;
            default:
                return true;
        }
    });
    private readonly _stoppedKeys = computed<ReadonlyArray<string> | null>(() => (this._keyFilter() ? ['enter', 'space'] : null));
    private readonly _guardedDescription = computed(() => {
        const events = this._stoppedEvents();
        const stopped = events === true ? 'every supported event' : events === false ? 'nothing (disabled)' : events.join(' and ');
        return `ngpStopEventPropagation stops ${stopped}${this._keyFilter() ? ', keys limited to Enter and Space' : ''}`;
    });
    private readonly _eventSummary = computed(() => {
        const log = this._eventLog();
        const plain = log.filter((entry) => entry.includes(PLAIN_ROW)).length;
        const guarded = log.filter((entry) => entry.includes(GUARDED_ROW)).length;
        return `Of the last ${log.length} logged events, ${plain} reached the plain row and ${guarded} reached the guarded row.`;
    });
    private readonly _countdownLabel = computed(() =>
        this._secondsLeft() > 0 ? `Opening both rows in ${this._secondsLeft()} s` : `Open both rows in ${COUNTDOWN_IN_SECONDS} s`,
    );
    private readonly _plainRowState = computed(() => describeOpenings(this._plainOpenings()));
    private readonly _guardedRowState = computed(() => describeOpenings(this._guardedOpenings()));
    private readonly _menuReport = computed(() => {
        const item = this._lastMenuItem();
        return item ? `activated reported ${item}.` : 'No menu item chosen yet.';
    });
    private readonly _canStartCountdown = computed(() => this._secondsLeft() === 0);
    private readonly _selectStopModeCommand = command<StopModeValue>((mode) => this._stopMode.set(mode));
    private readonly _setKeyFilterCommand = command<boolean>((keyFilter) => this._keyFilter.set(keyFilter));
    private readonly _clearLogCommand = command<void>(() => this._eventLog.set([]));
    private readonly _logRowEventCommand = command<IRowEvent>((event) => this.onExecuteLogRowEventCommand(event));
    private readonly _chooseMenuItemCommand = command<IMenuItemChoice>((choice) =>
        this._lastMenuItem.set(`"${choice.item}" on the ${choice.row.toLowerCase()}`),
    );
    private readonly _startCountdownCommand = command<void>(() => this.onExecuteStartCountdownCommand(), this._canStartCountdown);
    private _entryNumber = 0;
    private _countdown: ReturnType<typeof setInterval> | null = null;

    // #endregion

    // #region Ctor

    /**
     * Stops a running countdown with the page.
     */
    public constructor() {
        super();
        inject(DestroyRef).onDestroy(() => this.stopCountdown());
    }

    // #endregion

    // #region Properties

    /**
     * The label of the row without a directive.
     */
    public get plainRow(): string {
        return PLAIN_ROW;
    }

    /**
     * The label of the row with the directive.
     */
    public get guardedRow(): string {
        return GUARDED_ROW;
    }

    /**
     * The mode that renders the bare `ngpStopEventPropagation` attribute.
     */
    public get allEvents(): StopModeValue {
        return StopMode.All;
    }

    /**
     * The selectable configurations of the stop-propagation directive.
     */
    public get stopModes(): ReadonlyArray<{ readonly value: StopModeValue; readonly label: string }> {
        return STOP_MODES;
    }

    /**
     * Which events the guarded Delete button stops.
     */
    public get stopMode(): Signal<StopModeValue> {
        return this._stopMode.asReadonly();
    }

    /**
     * Whether the guarded Delete button stops only Enter and Space among the keyboard events.
     */
    public get keyFilter(): Signal<boolean> {
        return this._keyFilter.asReadonly();
    }

    /**
     * The value bound to `ngpStopEventPropagation` for the chosen mode.
     */
    public get stoppedEvents(): Signal<boolean | ReadonlyArray<StopEventPropagationEventName>> {
        return this._stoppedEvents;
    }

    /**
     * The value bound to `ngpStopEventPropagationKeys`.
     */
    public get stoppedKeys(): Signal<ReadonlyArray<string> | null> {
        return this._stoppedKeys;
    }

    /**
     * Describes the configuration of the guarded Delete button.
     */
    public get guardedDescription(): Signal<string> {
        return this._guardedDescription;
    }

    /**
     * What reached the two rows, newest first.
     */
    public get eventLog(): Signal<ReadonlyArray<string>> {
        return this._eventLog.asReadonly();
    }

    /**
     * Counts the logged events per row.
     */
    public get eventSummary(): Signal<string> {
        return this._eventSummary;
    }

    /**
     * The menu columns of the rows in the second section.
     */
    public get columns(): ReadonlyArray<string> {
        return COLUMNS;
    }

    /**
     * The seconds until both rows run their primary action; 0 while no countdown runs.
     */
    public get secondsLeft(): Signal<number> {
        return this._secondsLeft.asReadonly();
    }

    /**
     * The label of the countdown button.
     */
    public get countdownLabel(): Signal<string> {
        return this._countdownLabel;
    }

    /**
     * How often the guarded row ran its primary action; every change closes its menus.
     */
    public get guardedOpenings(): Signal<number> {
        return this._guardedOpenings.asReadonly();
    }

    /**
     * How often the plain row ran its primary action.
     */
    public get plainRowState(): Signal<string> {
        return this._plainRowState;
    }

    /**
     * How often the guarded row ran its primary action.
     */
    public get guardedRowState(): Signal<string> {
        return this._guardedRowState;
    }

    /**
     * Describes the menu item chosen last.
     */
    public get menuReport(): Signal<string> {
        return this._menuReport;
    }

    /**
     * Whether no countdown runs, so a new one can start.
     */
    public get canStartCountdown(): Signal<boolean> {
        return this._canStartCountdown;
    }

    /**
     * Chooses which events the guarded Delete button stops.
     */
    public get selectStopModeCommand(): Command<StopModeValue> {
        return this._selectStopModeCommand;
    }

    /**
     * Limits the stopped keyboard events to Enter and Space, or lifts the limit.
     */
    public get setKeyFilterCommand(): Command<boolean> {
        return this._setKeyFilterCommand;
    }

    /**
     * Clears the event log.
     */
    public get clearLogCommand(): Command<void> {
        return this._clearLogCommand;
    }

    /**
     * Logs an event that reached one of the rows of the first section.
     */
    public get logRowEventCommand(): Command<IRowEvent> {
        return this._logRowEventCommand;
    }

    /**
     * Records a chosen menu item.
     */
    public get chooseMenuItemCommand(): Command<IMenuItemChoice> {
        return this._chooseMenuItemCommand;
    }

    /**
     * Starts the countdown after which both rows run their primary action.
     */
    public get startCountdownCommand(): Command<void> {
        return this._startCountdownCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteLogRowEventCommand(event: IRowEvent): void {
        const key = event.key === null ? '' : ` (${event.key === ' ' ? 'Space' : event.key})`;
        const origin = event.fromDelete ? 'from Delete' : 'from the row';
        this._entryNumber += 1;
        const entry = `#${this._entryNumber} ${event.row} received ${event.type}${key} ${origin}`;
        this._eventLog.update((log) => [entry, ...log].slice(0, LOG_LIMIT));
    }

    private onExecuteStartCountdownCommand(): void {
        this.stopCountdown();
        this._secondsLeft.set(COUNTDOWN_IN_SECONDS);
        this._countdown = setInterval(() => {
            const left = this._secondsLeft() - 1;
            this._secondsLeft.set(Math.max(0, left));
            if (left <= 0) {
                this.stopCountdown();
                this._plainOpenings.update((count) => count + 1);
                this._guardedOpenings.update((count) => count + 1);
            }
        }, SECOND_IN_MILLISECONDS);
    }

    private stopCountdown(): void {
        if (this._countdown !== null) {
            clearInterval(this._countdown);
            this._countdown = null;
        }
    }

    // #endregion
}

/**
 * Describes how often a row ran its primary action.
 */
function describeOpenings(count: number): string {
    return count === 0 ? 'not opened yet' : `opened ${count} ${count === 1 ? 'time' : 'times'}`;
}
