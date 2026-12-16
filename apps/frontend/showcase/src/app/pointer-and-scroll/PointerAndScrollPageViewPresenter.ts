// #region Imports

import { computed, inject, Injectable, signal, type Signal } from '@angular/core';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { AssignSheet } from './AssignSheet';
import { PEOPLE } from './PEOPLE';

// #endregion

const LOG_LIMIT = 8;
const PLAIN_LIST = 'plain';
const BOUNDED_LIST = 'bounded';
const HOLD_SELECTOR = '[data-hold]';

const TIMEOUTS: ReadonlyArray<{ readonly milliseconds: number; readonly label: string }> = [
    { milliseconds: 1000, label: '1 s' },
    { milliseconds: 3000, label: '3 s' },
    { milliseconds: 5000, label: '5 s' },
];

/**
 * The state of the pointer and scroll page: the idle detection options with the log of its transitions, the scroll
 * events a document-level listener received per list and the person chosen last.
 */
@Injectable()
export class PointerAndScrollPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _sheet = inject(AssignSheet);
    private readonly _timeout = signal(3000);
    private readonly _idleDisabled = signal(false);
    private readonly _holdToolbar = signal(true);
    private readonly _idleLog = signal<ReadonlyArray<string>>([]);
    private readonly _assignee = signal<string | undefined>(undefined);
    private readonly _plainWheelEvents = signal(0);
    private readonly _boundedWheelEvents = signal(0);
    private readonly _wheelReport = computed(
        () =>
            `The document-level listener received ${this._plainWheelEvents()} wheel or touch events from the plain list and ${this._boundedWheelEvents()} from the bounded list.`,
    );
    private readonly _assignmentReport = computed(() => {
        const person = this._assignee();
        return person ? `activated reported ${person}.` : 'Nobody assigned yet.';
    });
    private readonly _selectTimeoutCommand = command<number>((milliseconds) => this._timeout.set(milliseconds));
    private readonly _setIdleDisabledCommand = command<boolean>((disabled) => this._idleDisabled.set(disabled));
    private readonly _setHoldToolbarCommand = command<boolean>((hold) => this._holdToolbar.set(hold));
    private readonly _logIdleCommand = command<boolean>((isIdle) => this.onExecuteLogIdleCommand(isIdle));
    private readonly _countScrollCommand = command<string>((list) => this.onExecuteCountScrollCommand(list));
    private readonly _resetCountersCommand = command<void>(() => this.onExecuteResetCountersCommand());
    private readonly _assignCommand = command<string>((person) => this._assignee.set(person));
    private readonly _openSheetCommand = command<void>(() => this._sheet.open({ wheelReport: this._wheelReport, assignCommand: this._assignCommand }));
    private _entryNumber = 0;

    // #endregion

    // #region Properties

    /**
     * The selectable timeouts.
     */
    public get timeouts(): ReadonlyArray<{ readonly milliseconds: number; readonly label: string }> {
        return TIMEOUTS;
    }

    /**
     * The inactivity in milliseconds before the stage is reported idle.
     */
    public get timeout(): Signal<number> {
        return this._timeout.asReadonly();
    }

    /**
     * Whether idle detection is suspended.
     */
    public get idleDisabled(): Signal<boolean> {
        return this._idleDisabled.asReadonly();
    }

    /**
     * Whether the toolbar is a hold region.
     */
    public get holdToolbar(): Signal<boolean> {
        return this._holdToolbar.asReadonly();
    }

    /**
     * The selector of the hold region.
     */
    public get holdSelector(): string {
        return HOLD_SELECTOR;
    }

    /**
     * The reported idle transitions, newest first.
     */
    public get idleLog(): Signal<ReadonlyArray<string>> {
        return this._idleLog.asReadonly();
    }

    /**
     * The people of the assignment menus.
     */
    public get people(): ReadonlyArray<string> {
        return PEOPLE;
    }

    /**
     * Describes the scroll events the document-level listener received per list.
     */
    public get wheelReport(): Signal<string> {
        return this._wheelReport;
    }

    /**
     * Describes the person chosen last.
     */
    public get assignmentReport(): Signal<string> {
        return this._assignmentReport;
    }

    /**
     * Chooses the inactivity before the stage is reported idle.
     */
    public get selectTimeoutCommand(): Command<number> {
        return this._selectTimeoutCommand;
    }

    /**
     * Suspends or resumes idle detection.
     */
    public get setIdleDisabledCommand(): Command<boolean> {
        return this._setIdleDisabledCommand;
    }

    /**
     * Makes the toolbar a hold region or not.
     */
    public get setHoldToolbarCommand(): Command<boolean> {
        return this._setHoldToolbarCommand;
    }

    /**
     * Logs a transition of the stage between idle and active.
     */
    public get logIdleCommand(): Command<boolean> {
        return this._logIdleCommand;
    }

    /**
     * Counts a scroll event that reached the document, per list it came from.
     */
    public get countScrollCommand(): Command<string> {
        return this._countScrollCommand;
    }

    /**
     * Resets the scroll event counters.
     */
    public get resetCountersCommand(): Command<void> {
        return this._resetCountersCommand;
    }

    /**
     * Assigns the person chosen in an assignment menu.
     */
    public get assignCommand(): Command<string> {
        return this._assignCommand;
    }

    /**
     * Opens the assignment menus in a modal sheet.
     */
    public get openSheetCommand(): Command<void> {
        return this._openSheetCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteLogIdleCommand(isIdle: boolean): void {
        this._entryNumber += 1;
        const text = isIdle ? `isIdle became true after ${this._timeout() / 1000} s without activity` : 'isIdle became false on activity';
        const entry = `#${this._entryNumber} ${text}`;
        this._idleLog.update((log) => [entry, ...log].slice(0, LOG_LIMIT));
    }

    private onExecuteCountScrollCommand(list: string): void {
        if (list === PLAIN_LIST) {
            this._plainWheelEvents.update((count) => count + 1);
        } else if (list === BOUNDED_LIST) {
            this._boundedWheelEvents.update((count) => count + 1);
        }
    }

    private onExecuteResetCountersCommand(): void {
        this._plainWheelEvents.set(0);
        this._boundedWheelEvents.set(0);
    }

    // #endregion
}
