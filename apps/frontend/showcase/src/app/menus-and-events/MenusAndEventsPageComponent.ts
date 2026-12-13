// #region Imports

import { afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { DropDownButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/drop-down-button';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { CloseDescendantMenusDirective, StopEventPropagationDirective, type StopEventPropagationEventName } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { StopMode, type StopModeValue } from './StopMode';

// #endregion

const LOG_LIMIT = 14;
const COUNTDOWN_IN_SECONDS = 3;
const SECOND_IN_MILLISECONDS = 1000;
const PLAIN_ROW = 'Plain row';
const GUARDED_ROW = 'Guarded row';
const OBSERVED_EVENTS: ReadonlyArray<string> = ['click', 'dblclick', 'mousedown', 'mouseup', 'pointerdown', 'pointerup', 'keydown', 'keyup'];

/**
 * `ngpStopEventPropagation` and `ngpCloseDescendantMenus`, each next to the same markup without the directive:
 *
 * - a delete button inside a row that listens to pointer, mouse and keyboard events, with a log of what reached the row;
 * - rows with contextual menus whose primary action runs while a menu is still open.
 */
@Component({
    selector: 'app-menus-and-events-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CloseDescendantMenusDirective,
        DemoPageComponent,
        DemoSectionComponent,
        DropDownButtonComponent,
        EmptyStateComponent,
        MenuComponent,
        MenuItemComponent,
        SegmentComponent,
        SegmentItemComponent,
        StopEventPropagationDirective,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Menus and events"
            description="Two directives that keep nested controls of a clickable row from interfering with the row: one stops events at a nested control, the other closes the row's menus before the row runs its own action."
        >
            <app-demo-section
                heading="1. Stop event propagation"
                description="Both rows listen to click, dblclick, mousedown, mouseup, pointerdown, pointerup, keydown and keyup. Click the Delete buttons, or focus them with Tab and press Enter, Space or another key, and compare what reached each row."
            >
                <mosaik-segment appDemoControls aria-label="Stopped events">
                    @for (option of stopModes; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="stopMode() === option.value"
                            (checked)="stopMode.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Only Enter and Space keys"
                    [isChecked]="keyFilter()"
                    (checked)="keyFilter.set(true)"
                    (unchecked)="keyFilter.set(false)"
                />
                <mosaik-button appDemoControls label="Clear log" icon="delete" appearance="plain" (click)="eventLog.set([])" />
                <div class="grid min-w-0 gap-4 md:grid-cols-2">
                    <div class="min-w-0" #plainRowElement>
                        <mosaik-card header="Release notes" subHeader="Without the directive">
                            <div class="flex min-w-0 items-center justify-between gap-3">
                                <mosaik-text text="Assigned to Ada Lovelace" [readonly]="true" [truncate]="true" />
                                <mosaik-button label="Delete" icon="trash" variant="danger" appearance="soft" />
                            </div>
                        </mosaik-card>
                    </div>
                    <div class="min-w-0" #guardedRowElement>
                        <mosaik-card header="Search ranking" [subHeader]="guardedDescription()">
                            <div class="flex min-w-0 items-center justify-between gap-3">
                                <mosaik-text text="Assigned to Grace Hopper" [readonly]="true" [truncate]="true" />
                                @if (stopMode() === allEvents && !keyFilter()) {
                                    <mosaik-button ngpStopEventPropagation label="Delete" icon="trash" variant="danger" appearance="soft" />
                                } @else {
                                    <mosaik-button
                                        label="Delete"
                                        icon="trash"
                                        variant="danger"
                                        appearance="soft"
                                        [ngpStopEventPropagation]="stoppedEvents()"
                                        [ngpStopEventPropagationKeys]="stoppedKeys()"
                                    />
                                }
                            </div>
                        </mosaik-card>
                    </div>
                </div>
                <mosaik-text [text]="eventSummary()" [wrap]="true" />
                @if (eventLog().length === 0) {
                    <mosaik-empty-state icon="list-bullet" header="Nothing reached a row yet" content="Interact with a row or its Delete button." />
                } @else {
                    <div class="flex min-w-0 flex-col gap-1">
                        @for (entry of eventLog(); track entry) {
                            <mosaik-text [text]="entry" [readonly]="true" [truncate]="true" />
                        }
                    </div>
                }
            </app-demo-section>

            <app-demo-section
                heading="2. Close descendant menus"
                description="Start the countdown, then open a menu in each row. When the countdown ends, both rows run their primary action; only the guarded row calls close() on its directive first, so its open menus close while the menus of the plain row stay open over the changed row."
            >
                <mosaik-button appDemoControls icon="clock" [label]="countdownLabel()" [disabled]="secondsLeft() > 0" (click)="startCountdown()" />
                <div class="grid min-w-0 gap-4 md:grid-cols-2">
                    <mosaik-card header="Onboarding tour" [subHeader]="'Without the directive · ' + plainRowState()">
                        <div class="flex min-w-0 flex-wrap items-center gap-2">
                            <mosaik-dropdown-button label="Move to" icon="folder" appearance="soft">
                                <mosaik-menu>
                                    @for (column of columns; track column) {
                                        <mosaik-menu-item [label]="column" (activated)="onMenuItem(plainRow, 'Move to ' + column)" />
                                    }
                                </mosaik-menu>
                            </mosaik-dropdown-button>
                            <mosaik-dropdown-button label="More" icon="more" appearance="plain">
                                <mosaik-menu>
                                    <mosaik-menu-item label="Rename" icon="edit" (activated)="onMenuItem(plainRow, 'Rename')" />
                                    <mosaik-menu-item label="Copy link" icon="link" (activated)="onMenuItem(plainRow, 'Copy link')" />
                                </mosaik-menu>
                            </mosaik-dropdown-button>
                        </div>
                    </mosaik-card>
                    <div class="min-w-0" ngpCloseDescendantMenus>
                        <mosaik-card header="Export to CSV" [subHeader]="'With ngpCloseDescendantMenus · ' + guardedRowState()">
                            <div class="flex min-w-0 flex-wrap items-center gap-2">
                                <mosaik-dropdown-button label="Move to" icon="folder" appearance="soft">
                                    <mosaik-menu>
                                        @for (column of columns; track column) {
                                            <mosaik-menu-item [label]="column" (activated)="onMenuItem(guardedRow, 'Move to ' + column)" />
                                        }
                                    </mosaik-menu>
                                </mosaik-dropdown-button>
                                <mosaik-dropdown-button label="More" icon="more" appearance="plain">
                                    <mosaik-menu>
                                        <mosaik-menu-item label="Rename" icon="edit" (activated)="onMenuItem(guardedRow, 'Rename')" />
                                        <mosaik-menu-item label="Copy link" icon="link" (activated)="onMenuItem(guardedRow, 'Copy link')" />
                                    </mosaik-menu>
                                </mosaik-dropdown-button>
                            </div>
                        </mosaik-card>
                    </div>
                </div>
                <mosaik-text [text]="menuReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class MenusAndEventsPageComponent {
    // #region Fields

    private readonly _menus = viewChild.required(CloseDescendantMenusDirective);
    private readonly _plainRowElement = viewChild.required<ElementRef<HTMLElement>>('plainRowElement');
    private readonly _guardedRowElement = viewChild.required<ElementRef<HTMLElement>>('guardedRowElement');
    private readonly _plainOpenings = signal(0);
    private readonly _guardedOpenings = signal(0);
    private readonly _lastMenuItem = signal<string | undefined>(undefined);
    private _entryNumber = 0;
    private _countdown: ReturnType<typeof setInterval> | null = null;

    // #endregion

    // #region Ctor

    /**
     * Observes the events that reach the two rows of the first section and stops a running countdown with the page.
     *
     * @remarks
     * The rows only observe bubbling events, as the surrounding handler of a real row would; they are no controls of
     * their own, so the listeners are attached here instead of as template event bindings.
     */
    public constructor() {
        const removers: Array<() => void> = [];
        afterNextRender(() => {
            removers.push(observe(this._plainRowElement().nativeElement, (event) => this.onRowEvent(PLAIN_ROW, event)));
            removers.push(observe(this._guardedRowElement().nativeElement, (event) => this.onRowEvent(GUARDED_ROW, event)));
        });
        inject(DestroyRef).onDestroy(() => {
            removers.forEach((remove) => remove());
            this.stopCountdown();
        });
    }

    // #endregion

    // #region Properties

    /**
     * The label of the row without a directive.
     */
    protected readonly plainRow = PLAIN_ROW;

    /**
     * The label of the row with the directive.
     */
    protected readonly guardedRow = GUARDED_ROW;

    /**
     * The mode that renders the bare `ngpStopEventPropagation` attribute.
     */
    protected readonly allEvents = StopMode.All;

    /**
     * Which events the guarded Delete button stops.
     */
    protected readonly stopMode = signal<StopModeValue>(StopMode.All);

    /**
     * Whether the guarded Delete button stops only Enter and Space among the keyboard events.
     */
    protected readonly keyFilter = signal(false);

    /**
     * The selectable configurations of the stop-propagation directive.
     */
    protected readonly stopModes: ReadonlyArray<{ readonly value: StopModeValue; readonly label: string }> = [
        { value: StopMode.All, label: 'All events' },
        { value: StopMode.Clicks, label: 'Clicks only' },
        { value: StopMode.Keyboard, label: 'Keyboard only' },
        { value: StopMode.Off, label: 'Off' },
    ];

    /**
     * The value bound to `ngpStopEventPropagation` for the chosen mode.
     */
    protected readonly stoppedEvents = computed<boolean | ReadonlyArray<StopEventPropagationEventName>>(() => {
        switch (this.stopMode()) {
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

    /**
     * The value bound to `ngpStopEventPropagationKeys`.
     */
    protected readonly stoppedKeys = computed<ReadonlyArray<string> | null>(() => (this.keyFilter() ? ['enter', 'space'] : null));

    /**
     * Describes the configuration of the guarded Delete button.
     */
    protected readonly guardedDescription = computed(() => {
        const events = this.stoppedEvents();
        const stopped = events === true ? 'every supported event' : events === false ? 'nothing (disabled)' : events.join(' and ');
        return `ngpStopEventPropagation stops ${stopped}${this.keyFilter() ? ', keys limited to Enter and Space' : ''}`;
    });

    /**
     * What reached the two rows, newest first.
     */
    protected readonly eventLog = signal<ReadonlyArray<string>>([]);

    /**
     * Counts the logged events per row.
     */
    protected readonly eventSummary = computed(() => {
        const log = this.eventLog();
        const plain = log.filter((entry) => entry.includes(PLAIN_ROW)).length;
        const guarded = log.filter((entry) => entry.includes(GUARDED_ROW)).length;
        return `Of the last ${log.length} logged events, ${plain} reached the plain row and ${guarded} reached the guarded row.`;
    });

    /**
     * The menu columns of the rows in the second section.
     */
    protected readonly columns: ReadonlyArray<string> = ['To do', 'In progress', 'Done'];

    /**
     * The seconds until both rows run their primary action; 0 while no countdown runs.
     */
    protected readonly secondsLeft = signal(0);

    /**
     * The label of the countdown button.
     */
    protected readonly countdownLabel = computed(() =>
        this.secondsLeft() > 0 ? `Opening both rows in ${this.secondsLeft()} s` : `Open both rows in ${COUNTDOWN_IN_SECONDS} s`,
    );

    /**
     * How often the plain row ran its primary action.
     */
    protected readonly plainRowState = computed(() => describeOpenings(this._plainOpenings()));

    /**
     * How often the guarded row ran its primary action.
     */
    protected readonly guardedRowState = computed(() => describeOpenings(this._guardedOpenings()));

    /**
     * Describes the menu item chosen last.
     */
    protected readonly menuReport = computed(() => {
        const item = this._lastMenuItem();
        return item ? `activated reported ${item}.` : 'No menu item chosen yet.';
    });

    // #endregion

    // #region Methods

    /**
     * Logs an event that reached one of the rows of the first section.
     */
    private onRowEvent(row: string, event: Event): void {
        const key = event instanceof KeyboardEvent ? ` (${event.key === ' ' ? 'Space' : event.key})` : '';
        const origin = event.target instanceof Element && event.target.closest('mosaik-button') ? 'from Delete' : 'from the row';
        this._entryNumber += 1;
        const entry = `#${this._entryNumber} ${row} received ${event.type}${key} ${origin}`;
        this.eventLog.update((log) => [entry, ...log].slice(0, LOG_LIMIT));
    }

    /**
     * Records a chosen menu item.
     */
    protected onMenuItem(row: string, item: string): void {
        this._lastMenuItem.set(`"${item}" on the ${row.toLowerCase()}`);
    }

    /**
     * Starts the countdown after which both rows run their primary action.
     */
    protected startCountdown(): void {
        this.stopCountdown();
        this.secondsLeft.set(COUNTDOWN_IN_SECONDS);
        this._countdown = setInterval(() => {
            const left = this.secondsLeft() - 1;
            this.secondsLeft.set(Math.max(0, left));
            if (left <= 0) {
                this.stopCountdown();
                this._plainOpenings.update((count) => count + 1);
                this.openGuardedRow();
            }
        }, SECOND_IN_MILLISECONDS);
    }

    /**
     * Runs the primary action of the guarded row: its menus close first.
     */
    private openGuardedRow(): void {
        this._menus().close();
        this._guardedOpenings.update((count) => count + 1);
    }

    /**
     * Cancels a running countdown.
     */
    private stopCountdown(): void {
        if (this._countdown !== null) {
            clearInterval(this._countdown);
            this._countdown = null;
        }
    }

    // #endregion
}

/**
 * Listens to every observed event on a row and returns the function that removes the listeners.
 */
function observe(row: HTMLElement, listener: (event: Event) => void): () => void {
    OBSERVED_EVENTS.forEach((name) => row.addEventListener(name, listener));
    return () => OBSERVED_EVENTS.forEach((name) => row.removeEventListener(name, listener));
}

/**
 * Describes how often a row ran its primary action.
 */
function describeOpenings(count: number): string {
    return count === 0 ? 'not opened yet' : `opened ${count} ${count === 1 ? 'time' : 'times'}`;
}
