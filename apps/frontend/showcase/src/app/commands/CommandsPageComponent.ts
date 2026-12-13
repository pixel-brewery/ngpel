// #region Imports

import {
    afterNextRender,
    ChangeDetectionStrategy,
    Component,
    computed,
    DestroyRef,
    effect,
    ElementRef,
    inject,
    signal,
    untracked,
    viewChild,
} from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    asyncAwaitCommand,
    asyncCommand,
    command,
    CommandDirective,
    compositeCommand,
    onAsyncAwaitResult,
    type Command,
    type LoadingRef,
} from '@pixel-brewery/ngpel-mvp';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';

// #endregion

const LOG_LIMIT = 16;
const SYNC_DURATION_IN_MILLISECONDS = 1500;
const UPLOAD_DURATION_IN_MILLISECONDS = 1000;
const REPORT_DURATION_IN_MILLISECONDS = 1200;
const ATTACHMENTS_DURATION_IN_MILLISECONDS = 1200;

/**
 * Commands of `@pixel-brewery/ngpel-mvp` bound to Mosaik buttons through `[ngpCommand]`, one section per command kind:
 *
 * - synchronous commands that always run or are gated by `canExecute`, combined with an own `[disabled]` binding;
 * - fire-and-forget asynchronous commands that take time, succeed or fail, with their busy state and a loading ref;
 * - a result-capturing command with its result, its error and `onAsyncAwaitResult`;
 * - one element answering several events, fixed and event-derived parameters, default and propagation handling;
 * - a composite command over registered child commands.
 *
 * Every execution is written to the log at the end of the page.
 */
@Component({
    selector: 'app-commands-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        ChipComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        EmptyStateComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Commands"
            description="WPF-style commands: an action paired with a reactive canExecute gate. [ngpCommand] binds them to the events of a host element and disables a click host whose command cannot run. Every execution lands in the log of the last section."
        >
            <app-demo-section
                heading="1. Synchronous commands"
                description="Add comment always runs. Approve runs only while its gate is open; with the gate closed, the directive disables the button. The own [disabled] binding applies as well: the button is disabled while either is true."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Approval allowed"
                    [isChecked]="approvalAllowed()"
                    (checked)="approvalAllowed.set(true)"
                    (unchecked)="approvalAllowed.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Disabled by binding"
                    [isChecked]="approveDisabled()"
                    (checked)="approveDisabled.set(true)"
                    (unchecked)="approveDisabled.set(false)"
                />
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <mosaik-button label="Add comment" icon="chat" [ngpCommand]="{ click: addComment }" />
                    <mosaik-button label="Approve" icon="checkmark" variant="success" [ngpCommand]="{ click: approve }" [disabled]="approveDisabled()" />
                    <mosaik-chip size="small" appearance="soft" [label]="'Comments: ' + comments()" />
                    <mosaik-chip
                        size="small"
                        appearance="soft"
                        [label]="'approve.canExecute(): ' + approve.canExecute()"
                        [variant]="approve.canExecute() ? 'success' : 'neutral'"
                    />
                </div>
            </app-demo-section>

            <app-demo-section
                heading="2. Asynchronous commands"
                description="Sync now takes 1.5 seconds and succeeds; Upload takes a second and fails. While a command runs it cannot run again, so the directive disables its button and the button shows its busy state. Both commands report to one loading ref. A fire-and-forget command consumes its failure silently."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Syncing allowed"
                    [isChecked]="syncAllowed()"
                    (checked)="syncAllowed.set(true)"
                    (unchecked)="syncAllowed.set(false)"
                />
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <mosaik-button label="Sync now" icon="redo" variant="primary" [ngpCommand]="{ click: sync }" [isBusy]="sync.isExecuting()" />
                    <mosaik-button label="Upload" icon="upload" [ngpCommand]="{ click: upload }" [isBusy]="upload.isExecuting()" />
                    <mosaik-chip
                        size="small"
                        appearance="soft"
                        [label]="runningOperations() === 0 ? 'Loading ref: idle' : 'Loading ref: ' + runningOperations() + ' running'"
                        [variant]="runningOperations() === 0 ? 'neutral' : 'info'"
                    />
                </div>
            </app-demo-section>

            <app-demo-section
                heading="3. Result and error"
                description="Generate report keeps the outcome of its last run: a result, or an error when the run fails. onAsyncAwaitResult reports every new result to the log."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Fail the next run"
                    [isChecked]="failReport()"
                    (checked)="failReport.set(true)"
                    (unchecked)="failReport.set(false)"
                />
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <mosaik-button
                        label="Generate report"
                        icon="file-text"
                        variant="primary"
                        [ngpCommand]="{ click: generateReport }"
                        [isBusy]="generateReport.isExecuting()"
                    />
                </div>
                <mosaik-text [text]="reportOutcome()" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="4. Events, parameters and propagation"
                description="The switch binds two custom events to two commands. The priority buttons share one command with a fixed ngpCommandParameter each. Archive derives its parameter from the click: hold Shift to delete permanently. The last button lets you switch preventDefault and stopPropagation and shows what reached the surrounding container."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Stop propagation"
                    [isChecked]="stopPropagation()"
                    (checked)="stopPropagation.set(true)"
                    (unchecked)="stopPropagation.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Prevent default"
                    [isChecked]="preventDefault()"
                    (checked)="preventDefault.set(true)"
                    (unchecked)="preventDefault.set(false)"
                />
                <div class="flex min-w-0 flex-col gap-4">
                    <mosaik-toggle-switch
                        label="Notify me about changes"
                        [isChecked]="notifications()"
                        [ngpCommand]="{ checked: enableNotifications, unchecked: disableNotifications }"
                        [ngpCommandPreventDefault]="false"
                    />
                    <div class="flex min-w-0 flex-wrap items-center gap-3">
                        @for (level of priorities; track level) {
                            <mosaik-button
                                [label]="level"
                                [appearance]="priority() === level ? 'solid' : 'outline'"
                                [ngpCommand]="{ click: setPriority }"
                                [ngpCommandParameter]="level"
                            />
                        }
                        <mosaik-button
                            label="Archive"
                            icon="folder"
                            variant="warning"
                            [ngpCommand]="{ click: archive }"
                            [ngpCommandParameterFromEvent]="shiftKeyOf"
                        />
                    </div>
                    <div class="min-w-0" #container>
                        <mosaik-card header="Surrounding container" subHeader="Listens to click">
                            <mosaik-button
                                label="Ping"
                                icon="send"
                                [ngpCommand]="{ click: ping }"
                                [ngpCommandStopPropagation]="stopPropagation()"
                                [ngpCommandPreventDefault]="preventDefault()"
                            />
                        </mosaik-card>
                    </div>
                </div>
            </app-demo-section>

            <app-demo-section
                heading="5. Composite command"
                description="Save all runs every registered child in order. It can run only while the form is valid, at least one child is registered and every registered child can run: while Save attachments is busy or Notify team is not allowed, Save all is disabled too."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Form valid"
                    [isChecked]="formValid()"
                    (checked)="formValid.set(true)"
                    (unchecked)="formValid.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Notify team allowed"
                    [isChecked]="notifyAllowed()"
                    (checked)="notifyAllowed.set(true)"
                    (unchecked)="notifyAllowed.set(false)"
                />
                @for (child of children; track child.label) {
                    <mosaik-toggle-switch
                        appDemoControls
                        [label]="'Register ' + child.label"
                        [isChecked]="registered().includes(child.label)"
                        (checked)="register(child.label, child.command)"
                        (unchecked)="unregister(child.label, child.command)"
                    />
                }
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <mosaik-button label="Save all" icon="save" variant="primary" [ngpCommand]="{ click: saveAll }" />
                    <mosaik-button
                        label="Save attachments"
                        icon="attach"
                        appearance="outline"
                        [ngpCommand]="{ click: saveAttachments }"
                        [isBusy]="saveAttachments.isExecuting()"
                    />
                    <mosaik-chip size="small" appearance="soft" [label]="'Registered: ' + saveAll.count()" />
                    <mosaik-chip
                        size="small"
                        appearance="soft"
                        [label]="'saveAll.canExecute(): ' + saveAll.canExecute()"
                        [variant]="saveAll.canExecute() ? 'success' : 'neutral'"
                    />
                </div>
            </app-demo-section>

            <app-demo-section heading="6. Execution log" description="The newest execution first.">
                <mosaik-button appDemoControls label="Clear log" icon="delete" appearance="plain" [disabled]="log().length === 0" (click)="log.set([])" />
                @if (log().length === 0) {
                    <mosaik-empty-state icon="list-task" header="Nothing executed yet" content="Run a command above." />
                } @else {
                    <div class="flex min-w-0 flex-col gap-1">
                        @for (entry of log(); track entry) {
                            <mosaik-text [text]="entry" [readonly]="true" [wrap]="true" />
                        }
                    </div>
                }
            </app-demo-section>
        </app-demo-page>
    `,
})
export class CommandsPageComponent {
    // #region Fields

    private readonly _running = signal(0);
    private readonly _container = viewChild.required<ElementRef<HTMLElement>>('container');
    private _entryNumber = 0;
    private _syncRun = 0;
    private _reportRun = 0;

    // #endregion

    // #region Ctor

    /**
     * Registers the initial children of the composite, reports the results of the report command and observes the
     * clicks that reach the container around the ping button.
     *
     * @remarks
     * The container only observes bubbling clicks; it is no control of its own, so the listener is attached here
     * instead of as a template event binding.
     */
    public constructor() {
        const onContainerClick = (event: Event): void =>
            this.write(`The surrounding container received the click (defaultPrevented: ${event.defaultPrevented})`);
        let container: HTMLElement | null = null;
        afterNextRender(() => {
            container = this._container().nativeElement;
            container.addEventListener('click', onContainerClick);
        });
        inject(DestroyRef).onDestroy(() => container?.removeEventListener('click', onContainerClick));

        this.saveAll.register(this.saveTitle);
        this.saveAll.register(this.saveAttachments);
        this.saveAll.register(this.notifyTeam);

        onAsyncAwaitResult(this.generateReport, (result) => this.write(`onAsyncAwaitResult received "${result}"`));

        effect(() => {
            const error = this.generateReport.error();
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
    protected readonly log = signal<ReadonlyArray<string>>([]);

    /**
     * The number of comments added by the first command.
     */
    protected readonly comments = signal(0);

    /**
     * The gate of the approve command.
     */
    protected readonly approvalAllowed = signal(true);

    /**
     * The own `[disabled]` binding of the approve button.
     */
    protected readonly approveDisabled = signal(false);

    /**
     * Adds a comment; always executable.
     */
    protected readonly addComment: Command<unknown> = command(() => {
        this.comments.update((count) => count + 1);
        this.write('Add comment executed');
    });

    /**
     * Approves the task while approval is allowed.
     */
    protected readonly approve: Command<unknown> = command(() => this.write('Approve executed'), this.approvalAllowed);

    /**
     * The number of asynchronous operations the loading ref tracks.
     */
    protected readonly runningOperations = this._running.asReadonly();

    /**
     * The loading ref the asynchronous commands enter while they run.
     */
    protected readonly loadingRef: LoadingRef = {
        enter: () => this._running.update((count) => count + 1),
        leave: () => this._running.update((count) => Math.max(0, count - 1)),
    };

    /**
     * The gate of the sync command.
     */
    protected readonly syncAllowed = signal(true);

    /**
     * Synchronizes after a delay and succeeds.
     */
    protected readonly sync = asyncCommand(
        async () => {
            this._syncRun += 1;
            const run = this._syncRun;
            this.write(`Sync now started (run ${run})`);
            await wait(SYNC_DURATION_IN_MILLISECONDS);
            this.write(`Sync now finished (run ${run})`);
        },
        this.syncAllowed,
        this.loadingRef,
    );

    /**
     * Uploads after a delay and fails; the command consumes the rejection.
     */
    protected readonly upload = asyncCommand(
        async () => {
            this.write('Upload started');
            await wait(UPLOAD_DURATION_IN_MILLISECONDS);
            this.write('Upload rejected; asyncCommand consumed the error');
            throw new Error('The upload service is unavailable.');
        },
        undefined,
        this.loadingRef,
    );

    /**
     * Whether the next report run fails.
     */
    protected readonly failReport = signal(false);

    /**
     * Generates a report and keeps its result or error.
     */
    protected readonly generateReport = asyncAwaitCommand<unknown, string>(
        async () => {
            this._reportRun += 1;
            const run = this._reportRun;
            const fails = this.failReport();
            this.write(`Generate report started (run ${run})`);
            await wait(REPORT_DURATION_IN_MILLISECONDS);
            if (fails) {
                throw new Error(`Run ${run}: the sample data source timed out.`);
            }
            return `Spring release status, run ${run}: 14 tasks done, 3 open`;
        },
        undefined,
        this.loadingRef,
    );

    /**
     * Describes the outcome of the last report run.
     */
    protected readonly reportOutcome = computed(() => {
        if (this.generateReport.isExecuting()) {
            return 'isExecuting() is true: the report is being generated.';
        }
        const error = this.generateReport.error();
        if (error) {
            return `error(): ${error.message} · result(): null`;
        }
        const result = this.generateReport.result();
        return result ? `result(): ${result} · error(): null` : 'No report generated yet.';
    });

    /**
     * Whether change notifications are on.
     */
    protected readonly notifications = signal(false);

    /**
     * Turns notifications on; bound to the `checked` event of the switch.
     */
    protected readonly enableNotifications: Command<unknown> = command(() => {
        this.notifications.set(true);
        this.write('Enable notifications executed by the checked event');
    });

    /**
     * Turns notifications off; bound to the `unchecked` event of the switch.
     */
    protected readonly disableNotifications: Command<unknown> = command(() => {
        this.notifications.set(false);
        this.write('Disable notifications executed by the unchecked event');
    });

    /**
     * The selectable priorities.
     */
    protected readonly priorities: ReadonlyArray<string> = ['Low', 'Medium', 'High'];

    /**
     * The chosen priority.
     */
    protected readonly priority = signal('Medium');

    /**
     * Sets the priority handed over as the fixed command parameter.
     */
    protected readonly setPriority: Command<unknown> = command((parameter: unknown) => {
        const level = String(parameter);
        this.priority.set(level);
        this.write(`Set priority executed with the parameter "${level}"`);
    });

    /**
     * Derives the archive parameter from the click: whether Shift was held.
     */
    protected readonly shiftKeyOf = (event: unknown): boolean => event instanceof MouseEvent && event.shiftKey;

    /**
     * Archives the task, or deletes it permanently when the parameter is `true`.
     */
    protected readonly archive: Command<unknown> = command((parameter: unknown) =>
        this.write(parameter === true ? 'Archive executed with true: delete permanently' : 'Archive executed with false: move to the archive'),
    );

    /**
     * Whether the ping command stops the propagation of its click.
     */
    protected readonly stopPropagation = signal(true);

    /**
     * Whether the ping command prevents the default of its click.
     */
    protected readonly preventDefault = signal(true);

    /**
     * Pings; used to show what the surrounding container receives.
     */
    protected readonly ping: Command<unknown> = command(() => this.write('Ping executed'));

    /**
     * Whether the form of the composite is valid.
     */
    protected readonly formValid = signal(true);

    /**
     * Whether the team may be notified.
     */
    protected readonly notifyAllowed = signal(true);

    /**
     * Saves the title.
     */
    protected readonly saveTitle: Command<unknown> = command(() => this.write('Save title executed'));

    /**
     * Saves the attachments after a delay.
     */
    protected readonly saveAttachments = asyncCommand(
        async () => {
            this.write('Save attachments started');
            await wait(ATTACHMENTS_DURATION_IN_MILLISECONDS);
            this.write('Save attachments finished');
        },
        undefined,
        this.loadingRef,
    );

    /**
     * Notifies the team.
     */
    protected readonly notifyTeam: Command<unknown> = command(() => this.write('Notify team executed'), this.notifyAllowed);

    /**
     * Runs the registered children in order.
     */
    protected readonly saveAll = compositeCommand<unknown>(this.formValid);

    /**
     * The children the composite can register, with their labels.
     */
    protected readonly children: ReadonlyArray<{ readonly label: string; readonly command: Command<unknown> }> = [
        { label: 'Save title', command: this.saveTitle },
        { label: 'Save attachments', command: this.saveAttachments },
        { label: 'Notify team', command: this.notifyTeam },
    ];

    /**
     * The labels of the registered children.
     */
    protected readonly registered = signal<ReadonlyArray<string>>(['Save title', 'Save attachments', 'Notify team']);

    // #endregion

    // #region Methods

    /**
     * Registers a child command with the composite.
     */
    protected register(label: string, child: Command<unknown>): void {
        if (!this.saveAll.has(child)) {
            this.saveAll.register(child);
            this.registered.update((labels) => [...labels, label]);
            this.write(`${label} registered`);
        }
    }

    /**
     * Unregisters a child command from the composite.
     */
    protected unregister(label: string, child: Command<unknown>): void {
        if (this.saveAll.has(child)) {
            this.saveAll.unregister(child);
            this.registered.update((labels) => labels.filter((entry) => entry !== label));
            this.write(`${label} unregistered`);
        }
    }

    /**
     * Adds a numbered entry to the log.
     */
    private write(text: string): void {
        this._entryNumber += 1;
        const entry = `#${this._entryNumber} ${text}`;
        this.log.update((log) => [entry, ...log].slice(0, LOG_LIMIT));
    }

    // #endregion
}

/**
 * Resolves after the given delay.
 */
function wait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
