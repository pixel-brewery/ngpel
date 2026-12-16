// #region Imports

import { computed, effect, Injectable, signal, untracked, type Signal } from '@angular/core';
import {
    asyncAwaitCommand,
    asyncCommand,
    command,
    compositeCommand,
    onAsyncAwaitResult,
    ViewPresenter,
    type AsyncAwaitCommand,
    type AsyncCommand,
    type Command,
    type CompositeCommand,
    type LoadingRef,
} from '@pixel-brewery/presenter-angular';
import type { ICompositeChild } from './ICompositeChild';

// #endregion

const LOG_LIMIT = 16;
const SYNC_DURATION_IN_MILLISECONDS = 1500;
const UPLOAD_DURATION_IN_MILLISECONDS = 1000;
const REPORT_DURATION_IN_MILLISECONDS = 1200;
const ATTACHMENTS_DURATION_IN_MILLISECONDS = 1200;
const PRIORITIES: ReadonlyArray<string> = ['Low', 'Medium', 'High'];

/**
 * The commands the commands page binds to Mosaik buttons, one group per command kind, and the log every execution is
 * written to.
 */
@Injectable()
export class CommandsPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _log = signal<ReadonlyArray<string>>([]);
    private readonly _running = signal(0);
    private readonly _comments = signal(0);
    private readonly _approvalAllowed = signal(true);
    private readonly _approveDisabled = signal(false);
    private readonly _syncAllowed = signal(true);
    private readonly _failReport = signal(false);
    private readonly _notifications = signal(false);
    private readonly _priority = signal('Medium');
    private readonly _stopPropagation = signal(true);
    private readonly _preventDefault = signal(true);
    private readonly _formValid = signal(true);
    private readonly _notifyAllowed = signal(true);
    private readonly _registered = signal<ReadonlyArray<string>>(['Save title', 'Save attachments', 'Notify team']);
    private readonly _operationCounter: LoadingRef = {
        enter: () => this._running.update((count) => count + 1),
        leave: () => this._running.update((count) => Math.max(0, count - 1)),
    };
    private readonly _canClearLog = computed(() => this._log().length > 0);
    private readonly _addCommentCommand: Command<unknown> = command(() => {
        this._comments.update((count) => count + 1);
        this.write('Add comment executed');
    });
    private readonly _approveCommand: Command<unknown> = command(() => this.write('Approve executed'), this._approvalAllowed);
    private readonly _syncCommand: AsyncCommand<unknown> = asyncCommand(() => this.onExecuteSyncCommand(), this._syncAllowed, this._operationCounter);
    private readonly _uploadCommand: AsyncCommand<unknown> = asyncCommand(() => this.onExecuteUploadCommand(), undefined, this._operationCounter);
    private readonly _generateReportCommand: AsyncAwaitCommand<unknown, string> = asyncAwaitCommand<unknown, string>(
        () => this.onExecuteGenerateReportCommand(),
        undefined,
        this._operationCounter,
    );
    private readonly _reportOutcome = computed(() => {
        if (this._generateReportCommand.isExecuting()) {
            return 'isExecuting() is true: the report is being generated.';
        }
        const error = this._generateReportCommand.error();
        if (error) {
            return `error(): ${error.message} · result(): null`;
        }
        const result = this._generateReportCommand.result();
        return result ? `result(): ${result} · error(): null` : 'No report generated yet.';
    });
    private readonly _enableNotificationsCommand: Command<unknown> = command(() => {
        this._notifications.set(true);
        this.write('Enable notifications executed by the checked event');
    });
    private readonly _disableNotificationsCommand: Command<unknown> = command(() => {
        this._notifications.set(false);
        this.write('Disable notifications executed by the unchecked event');
    });
    private readonly _setPriorityCommand: Command<unknown> = command((parameter: unknown) => {
        const level = String(parameter);
        this._priority.set(level);
        this.write(`Set priority executed with the parameter "${level}"`);
    });
    private readonly _archiveCommand: Command<unknown> = command((parameter: unknown) =>
        this.write(parameter === true ? 'Archive executed with true: delete permanently' : 'Archive executed with false: move to the archive'),
    );
    private readonly _pingCommand: Command<unknown> = command(() => this.write('Ping executed'));
    private readonly _saveTitleCommand: Command<unknown> = command(() => this.write('Save title executed'));
    private readonly _saveAttachmentsCommand: AsyncCommand<unknown> = asyncCommand(
        () => this.onExecuteSaveAttachmentsCommand(),
        undefined,
        this._operationCounter,
    );
    private readonly _notifyTeamCommand: Command<unknown> = command(() => this.write('Notify team executed'), this._notifyAllowed);
    private readonly _saveAllCommand: CompositeCommand<unknown> = compositeCommand<unknown>(this._formValid);
    private readonly _children: ReadonlyArray<ICompositeChild> = [
        { label: 'Save title', command: this._saveTitleCommand },
        { label: 'Save attachments', command: this._saveAttachmentsCommand },
        { label: 'Notify team', command: this._notifyTeamCommand },
    ];
    private readonly _registerChildCommand = command<ICompositeChild>((child) => this.onExecuteRegisterChildCommand(child));
    private readonly _unregisterChildCommand = command<ICompositeChild>((child) => this.onExecuteUnregisterChildCommand(child));
    private readonly _logContainerClickCommand = command<boolean>((defaultPrevented) =>
        this.write(`The surrounding container received the click (defaultPrevented: ${defaultPrevented})`),
    );
    private readonly _clearLogCommand = command<void>(() => this._log.set([]), this._canClearLog);
    private readonly _setApprovalAllowedCommand = command<boolean>((allowed) => this._approvalAllowed.set(allowed));
    private readonly _setApproveDisabledCommand = command<boolean>((disabled) => this._approveDisabled.set(disabled));
    private readonly _setSyncAllowedCommand = command<boolean>((allowed) => this._syncAllowed.set(allowed));
    private readonly _setFailReportCommand = command<boolean>((fail) => this._failReport.set(fail));
    private readonly _setStopPropagationCommand = command<boolean>((stop) => this._stopPropagation.set(stop));
    private readonly _setPreventDefaultCommand = command<boolean>((prevent) => this._preventDefault.set(prevent));
    private readonly _setFormValidCommand = command<boolean>((valid) => this._formValid.set(valid));
    private readonly _setNotifyAllowedCommand = command<boolean>((allowed) => this._notifyAllowed.set(allowed));
    private _entryNumber = 0;
    private _syncRun = 0;
    private _reportRun = 0;

    // #endregion

    // #region Ctor

    /**
     * Registers the initial children of the composite and reports the results and errors of the report command.
     */
    public constructor() {
        super();
        this._saveAllCommand.register(this._saveTitleCommand);
        this._saveAllCommand.register(this._saveAttachmentsCommand);
        this._saveAllCommand.register(this._notifyTeamCommand);

        onAsyncAwaitResult(this._generateReportCommand, (result) => this.write(`onAsyncAwaitResult received "${result}"`));

        effect(() => {
            const error = this._generateReportCommand.error();
            if (error) {
                untracked(() => this.write(`Generate report failed; error() holds "${error.message}"`));
            }
        });
    }

    // #endregion

    // #region Properties

    /**
     * The executions, newest first.
     */
    public get log(): Signal<ReadonlyArray<string>> {
        return this._log.asReadonly();
    }

    /**
     * Whether the log holds an execution to clear.
     */
    public get canClearLog(): Signal<boolean> {
        return this._canClearLog;
    }

    /**
     * The number of comments added by the first command.
     */
    public get comments(): Signal<number> {
        return this._comments.asReadonly();
    }

    /**
     * The gate of the approve command.
     */
    public get approvalAllowed(): Signal<boolean> {
        return this._approvalAllowed.asReadonly();
    }

    /**
     * The own `[disabled]` binding of the approve button.
     */
    public get approveDisabled(): Signal<boolean> {
        return this._approveDisabled.asReadonly();
    }

    /**
     * The number of asynchronous operations the loading ref tracks.
     */
    public get runningOperations(): Signal<number> {
        return this._running.asReadonly();
    }

    /**
     * The gate of the sync command.
     */
    public get syncAllowed(): Signal<boolean> {
        return this._syncAllowed.asReadonly();
    }

    /**
     * Whether the next report run fails.
     */
    public get failReport(): Signal<boolean> {
        return this._failReport.asReadonly();
    }

    /**
     * Describes the outcome of the last report run.
     */
    public get reportOutcome(): Signal<string> {
        return this._reportOutcome;
    }

    /**
     * Whether change notifications are on.
     */
    public get notifications(): Signal<boolean> {
        return this._notifications.asReadonly();
    }

    /**
     * The selectable priorities.
     */
    public get priorities(): ReadonlyArray<string> {
        return PRIORITIES;
    }

    /**
     * The chosen priority.
     */
    public get priority(): Signal<string> {
        return this._priority.asReadonly();
    }

    /**
     * Whether the ping command stops the propagation of its click.
     */
    public get stopPropagation(): Signal<boolean> {
        return this._stopPropagation.asReadonly();
    }

    /**
     * Whether the ping command prevents the default of its click.
     */
    public get preventDefault(): Signal<boolean> {
        return this._preventDefault.asReadonly();
    }

    /**
     * Whether the form of the composite is valid.
     */
    public get formValid(): Signal<boolean> {
        return this._formValid.asReadonly();
    }

    /**
     * Whether the team may be notified.
     */
    public get notifyAllowed(): Signal<boolean> {
        return this._notifyAllowed.asReadonly();
    }

    /**
     * The children the composite can register, with their labels.
     */
    public get children(): ReadonlyArray<ICompositeChild> {
        return this._children;
    }

    /**
     * The labels of the registered children.
     */
    public get registered(): Signal<ReadonlyArray<string>> {
        return this._registered.asReadonly();
    }

    /**
     * Adds a comment; always executable.
     */
    public get addCommentCommand(): Command<unknown> {
        return this._addCommentCommand;
    }

    /**
     * Approves the task while approval is allowed.
     */
    public get approveCommand(): Command<unknown> {
        return this._approveCommand;
    }

    /**
     * Synchronizes after a delay and succeeds.
     */
    public get syncCommand(): AsyncCommand<unknown> {
        return this._syncCommand;
    }

    /**
     * Uploads after a delay and fails; the command consumes the rejection.
     */
    public get uploadCommand(): AsyncCommand<unknown> {
        return this._uploadCommand;
    }

    /**
     * Generates a report and keeps its result or error.
     */
    public get generateReportCommand(): AsyncAwaitCommand<unknown, string> {
        return this._generateReportCommand;
    }

    /**
     * Turns notifications on; bound to the `checked` event of the switch.
     */
    public get enableNotificationsCommand(): Command<unknown> {
        return this._enableNotificationsCommand;
    }

    /**
     * Turns notifications off; bound to the `unchecked` event of the switch.
     */
    public get disableNotificationsCommand(): Command<unknown> {
        return this._disableNotificationsCommand;
    }

    /**
     * Sets the priority handed over as the fixed command parameter.
     */
    public get setPriorityCommand(): Command<unknown> {
        return this._setPriorityCommand;
    }

    /**
     * Archives the task, or deletes it permanently when the parameter is `true`.
     */
    public get archiveCommand(): Command<unknown> {
        return this._archiveCommand;
    }

    /**
     * Pings; used to show what the surrounding container receives.
     */
    public get pingCommand(): Command<unknown> {
        return this._pingCommand;
    }

    /**
     * Saves the attachments after a delay.
     */
    public get saveAttachmentsCommand(): AsyncCommand<unknown> {
        return this._saveAttachmentsCommand;
    }

    /**
     * Runs the registered children in order.
     */
    public get saveAllCommand(): CompositeCommand<unknown> {
        return this._saveAllCommand;
    }

    /**
     * Registers a child command with the composite.
     */
    public get registerChildCommand(): Command<ICompositeChild> {
        return this._registerChildCommand;
    }

    /**
     * Unregisters a child command from the composite.
     */
    public get unregisterChildCommand(): Command<ICompositeChild> {
        return this._unregisterChildCommand;
    }

    /**
     * Logs a click that reached the container around the ping button.
     */
    public get logContainerClickCommand(): Command<boolean> {
        return this._logContainerClickCommand;
    }

    /**
     * Clears the log.
     */
    public get clearLogCommand(): Command<void> {
        return this._clearLogCommand;
    }

    /**
     * Opens or closes the gate of the approve command.
     */
    public get setApprovalAllowedCommand(): Command<boolean> {
        return this._setApprovalAllowedCommand;
    }

    /**
     * Sets the own `[disabled]` binding of the approve button.
     */
    public get setApproveDisabledCommand(): Command<boolean> {
        return this._setApproveDisabledCommand;
    }

    /**
     * Opens or closes the gate of the sync command.
     */
    public get setSyncAllowedCommand(): Command<boolean> {
        return this._setSyncAllowedCommand;
    }

    /**
     * Decides whether the next report run fails.
     */
    public get setFailReportCommand(): Command<boolean> {
        return this._setFailReportCommand;
    }

    /**
     * Decides whether the ping command stops the propagation of its click.
     */
    public get setStopPropagationCommand(): Command<boolean> {
        return this._setStopPropagationCommand;
    }

    /**
     * Decides whether the ping command prevents the default of its click.
     */
    public get setPreventDefaultCommand(): Command<boolean> {
        return this._setPreventDefaultCommand;
    }

    /**
     * Marks the form of the composite valid or invalid.
     */
    public get setFormValidCommand(): Command<boolean> {
        return this._setFormValidCommand;
    }

    /**
     * Opens or closes the gate of the notify team command.
     */
    public get setNotifyAllowedCommand(): Command<boolean> {
        return this._setNotifyAllowedCommand;
    }

    // #endregion

    // #region Methods

    private async onExecuteSyncCommand(): Promise<void> {
        this._syncRun += 1;
        const run = this._syncRun;
        this.write(`Sync now started (run ${run})`);
        await wait(SYNC_DURATION_IN_MILLISECONDS);
        this.write(`Sync now finished (run ${run})`);
    }

    private async onExecuteUploadCommand(): Promise<void> {
        this.write('Upload started');
        await wait(UPLOAD_DURATION_IN_MILLISECONDS);
        this.write('Upload rejected; asyncCommand consumed the error');
        throw new Error('The upload service is unavailable.');
    }

    private async onExecuteGenerateReportCommand(): Promise<string> {
        this._reportRun += 1;
        const run = this._reportRun;
        const fails = this._failReport();
        this.write(`Generate report started (run ${run})`);
        await wait(REPORT_DURATION_IN_MILLISECONDS);
        if (fails) {
            throw new Error(`Run ${run}: the sample data source timed out.`);
        }
        return `Spring release status, run ${run}: 14 tasks done, 3 open`;
    }

    private async onExecuteSaveAttachmentsCommand(): Promise<void> {
        this.write('Save attachments started');
        await wait(ATTACHMENTS_DURATION_IN_MILLISECONDS);
        this.write('Save attachments finished');
    }

    private onExecuteRegisterChildCommand(child: ICompositeChild): void {
        if (!this._saveAllCommand.has(child.command)) {
            this._saveAllCommand.register(child.command);
            this._registered.update((labels) => [...labels, child.label]);
            this.write(`${child.label} registered`);
        }
    }

    private onExecuteUnregisterChildCommand(child: ICompositeChild): void {
        if (this._saveAllCommand.has(child.command)) {
            this._saveAllCommand.unregister(child.command);
            this._registered.update((labels) => labels.filter((entry) => entry !== child.label));
            this.write(`${child.label} unregistered`);
        }
    }

    private write(text: string): void {
        this._entryNumber += 1;
        const entry = `#${this._entryNumber} ${text}`;
        this._log.update((log) => [entry, ...log].slice(0, LOG_LIMIT));
    }

    // #endregion
}

/**
 * Resolves after the given delay.
 */
function wait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
