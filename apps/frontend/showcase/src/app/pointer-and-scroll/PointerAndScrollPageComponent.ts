// #region Imports

import { DOCUMENT, NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, DestroyRef, effect, inject, signal, viewChild } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { DropDownButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/drop-down-button';
import { MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { SheetComponent, SheetContentComponent, SheetHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/sheet';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { OverlayScrollBoundaryDirective, PointerIdleDirective } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { PEOPLE } from './PEOPLE';

// #endregion

const LOG_LIMIT = 8;
const PLAIN_LIST = 'plain';
const BOUNDED_LIST = 'bounded';
const HOLD_SELECTOR = '[data-hold]';

/**
 * `ngpPointerIdle` and `ngpOverlayScrollBoundary`, one section each:
 *
 * - a presentation stage that hides its toolbar while the pointer rests, with the timeout, the disabled state and a hold
 *   region to try, and a log of the reported transitions;
 * - two assignment menus whose lists scroll, one of them inside the directive, with the wheel events a document-level
 *   listener still receives and a modal sheet that locks the page behind it.
 */
@Component({
    selector: 'app-pointer-and-scroll-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        ChipComponent,
        DemoPageComponent,
        DemoSectionComponent,
        DropDownButtonComponent,
        MenuComponent,
        MenuItemComponent,
        NgTemplateOutlet,
        OverlayScrollBoundaryDirective,
        PointerIdleDirective,
        SegmentComponent,
        SegmentItemComponent,
        SheetComponent,
        SheetContentComponent,
        SheetHeaderComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Pointer and scroll"
            description="Two directives for pointer-driven surfaces: one reports when the pointer has rested on a surface for a while, the other keeps the wheel and touch scrolling of a list inside an overlay from being cancelled by a document scroll lock."
        >
            <app-demo-section
                heading="1. Pointer idle"
                description="Move the pointer over the stage, then keep it still. After the timeout the stage is reported idle and hides its toolbar; any pointer, wheel, keyboard or focus activity on the stage makes it active again. With the hold region, a pointer resting on the toolbar keeps the stage active. Touch devices without hover are never reported idle."
            >
                <mosaik-segment appDemoControls aria-label="Timeout">
                    @for (option of timeouts; track option.milliseconds) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.label"
                            [isChecked]="timeout() === option.milliseconds"
                            (checked)="timeout.set(option.milliseconds)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Disabled"
                    [isChecked]="disabled()"
                    (checked)="disabled.set(true)"
                    (unchecked)="disabled.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Hold on the toolbar"
                    [isChecked]="holdToolbar()"
                    (checked)="holdToolbar.set(true)"
                    (unchecked)="holdToolbar.set(false)"
                />
                <div
                    class="min-w-0"
                    ngpPointerIdle
                    #idle="ngpPointerIdle"
                    [ngpPointerIdleTimeout]="timeout()"
                    [ngpPointerIdleDisabled]="disabled()"
                    [ngpPointerIdleHold]="holdToolbar() ? holdSelector : null"
                >
                    <mosaik-card header="Spring release review" subHeader="Slide 3 of 12">
                        <div class="flex min-h-48 min-w-0 flex-col justify-between gap-6">
                            <div class="flex min-w-0 flex-wrap items-center justify-between gap-3">
                                <mosaik-text text="Rest the pointer here and watch the toolbar." [wrap]="true" />
                                <mosaik-chip
                                    size="small"
                                    appearance="soft"
                                    [label]="idle.isIdle() ? 'Idle' : 'Active'"
                                    [variant]="idle.isIdle() ? 'neutral' : 'success'"
                                />
                            </div>
                            @if (!idle.isIdle()) {
                                <div class="flex min-w-0 flex-wrap items-center gap-2" data-hold>
                                    <mosaik-button label="Previous" icon="chevron-left" appearance="soft" />
                                    <mosaik-button label="Pause" icon="pause" appearance="soft" />
                                    <mosaik-button label="Next" icon="chevron-right" appearance="soft" />
                                </div>
                            } @else {
                                <mosaik-text text="Toolbar hidden while the pointer rests." [readonly]="true" />
                            }
                        </div>
                    </mosaik-card>
                </div>
                <div class="flex min-w-0 flex-col gap-1">
                    @for (entry of idleLog(); track entry) {
                        <mosaik-text [text]="entry" [readonly]="true" [truncate]="true" />
                    } @empty {
                        <mosaik-text text="isIdle has not changed yet." [readonly]="true" />
                    }
                </div>
            </app-demo-section>

            <app-demo-section
                heading="2. Overlay scroll boundary"
                description="Open both assignment menus and scroll their lists with the mouse wheel or a touch gesture. A wheel listener on the document stands in for an overlay scroll lock, which listens there and cancels the scrolling it receives: it still sees the events of the plain list, while ngpOverlayScrollBoundary stops those of the bounded list before they reach the document. Open the modal sheet to try the same menus while a real Mosaik scroll lock is active."
            >
                <mosaik-button appDemoControls label="Open in a modal sheet" icon="panel-right" (click)="sheetOpen.set(true)" />
                <mosaik-button appDemoControls label="Reset counters" icon="redo" appearance="plain" (click)="resetCounters()" />
                <ng-container [ngTemplateOutlet]="assignMenus" />
                <mosaik-text [text]="wheelReport()" [wrap]="true" />
                <mosaik-text [text]="assignmentReport()" [readonly]="true" [wrap]="true" />
                <mosaik-sheet [isOpen]="sheetOpen()" [isModal]="true" [hasBackdrop]="true" [closeable]="true" (closed)="sheetOpen.set(false)">
                    <mosaik-sheet-header slot="header" text="Assign the review" />
                    <mosaik-sheet-content slot="content">
                        <div class="flex min-w-0 flex-col gap-4 p-4">
                            <mosaik-text text="The sheet locks scrolling of the page behind it. Scroll both menu lists here." [wrap]="true" />
                            <ng-container [ngTemplateOutlet]="assignMenus" />
                            <mosaik-text [text]="wheelReport()" [wrap]="true" />
                        </div>
                    </mosaik-sheet-content>
                </mosaik-sheet>
                <ng-template #assignMenus>
                    <div class="flex min-w-0 flex-wrap items-center gap-3">
                        <mosaik-dropdown-button label="Assign (plain list)" icon="person" appearance="soft" dropDownMaxHeight="320px">
                            <div class="max-h-48 overflow-y-auto" data-scroll-list="plain">
                                <mosaik-menu>
                                    @for (person of people; track person) {
                                        <mosaik-menu-item [label]="person" (activated)="assignee.set(person)" />
                                    }
                                </mosaik-menu>
                            </div>
                        </mosaik-dropdown-button>
                        <mosaik-dropdown-button label="Assign (bounded list)" icon="person" appearance="soft" dropDownMaxHeight="320px">
                            <div class="max-h-48 overflow-y-auto" data-scroll-list="bounded" ngpOverlayScrollBoundary>
                                <mosaik-menu>
                                    @for (person of people; track person) {
                                        <mosaik-menu-item [label]="person" (activated)="assignee.set(person)" />
                                    }
                                </mosaik-menu>
                            </div>
                        </mosaik-dropdown-button>
                    </div>
                </ng-template>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class PointerAndScrollPageComponent {
    // #region Fields

    private readonly _idle = viewChild(PointerIdleDirective);
    private readonly _plainWheelEvents = signal(0);
    private readonly _boundedWheelEvents = signal(0);
    private _wasIdle = false;
    private _entryNumber = 0;

    // #endregion

    // #region Ctor

    /**
     * Logs the idle transitions and counts the scroll events that reach the document.
     */
    public constructor() {
        effect(() => {
            const isIdle = this._idle()?.isIdle() ?? false;
            if (isIdle !== this._wasIdle) {
                this._wasIdle = isIdle;
                this.logIdle(isIdle ? `isIdle became true after ${this.timeout() / 1000} s without activity` : 'isIdle became false on activity');
            }
        });

        const document = inject(DOCUMENT);
        const options: AddEventListenerOptions = { capture: true, passive: true };
        const listener = (event: Event): void => this.countScrollEvent(event);
        document.addEventListener('wheel', listener, options);
        document.addEventListener('touchmove', listener, options);
        inject(DestroyRef).onDestroy(() => {
            document.removeEventListener('wheel', listener, options);
            document.removeEventListener('touchmove', listener, options);
        });
    }

    // #endregion

    // #region Properties

    /**
     * The inactivity in milliseconds before the stage is reported idle.
     */
    protected readonly timeout = signal(3000);

    /**
     * The selectable timeouts.
     */
    protected readonly timeouts: ReadonlyArray<{ readonly milliseconds: number; readonly label: string }> = [
        { milliseconds: 1000, label: '1 s' },
        { milliseconds: 3000, label: '3 s' },
        { milliseconds: 5000, label: '5 s' },
    ];

    /**
     * Whether idle detection is suspended.
     */
    protected readonly disabled = signal(false);

    /**
     * Whether the toolbar is a hold region.
     */
    protected readonly holdToolbar = signal(true);

    /**
     * The selector of the hold region.
     */
    protected readonly holdSelector = HOLD_SELECTOR;

    /**
     * The reported idle transitions, newest first.
     */
    protected readonly idleLog = signal<ReadonlyArray<string>>([]);

    /**
     * The people of the assignment menus.
     */
    protected readonly people = PEOPLE;

    /**
     * The person chosen last in an assignment menu.
     */
    protected readonly assignee = signal<string | undefined>(undefined);

    /**
     * Whether the modal sheet is open.
     */
    protected readonly sheetOpen = signal(false);

    /**
     * Describes the scroll events the document-level listener received per list.
     */
    protected readonly wheelReport = computed(
        () =>
            `The document-level listener received ${this._plainWheelEvents()} wheel or touch events from the plain list and ${this._boundedWheelEvents()} from the bounded list.`,
    );

    /**
     * Describes the person chosen last.
     */
    protected readonly assignmentReport = computed(() => {
        const person = this.assignee();
        return person ? `activated reported ${person}.` : 'Nobody assigned yet.';
    });

    // #endregion

    // #region Methods

    /**
     * Resets the scroll event counters.
     */
    protected resetCounters(): void {
        this._plainWheelEvents.set(0);
        this._boundedWheelEvents.set(0);
    }

    /**
     * Counts a scroll event that reached the document, per list it came from.
     */
    private countScrollEvent(event: Event): void {
        const list = event.composedPath().find((target): target is HTMLElement => target instanceof HTMLElement && target.dataset['scrollList'] !== undefined);
        const name = list?.dataset['scrollList'];
        if (name === PLAIN_LIST) {
            this._plainWheelEvents.update((count) => count + 1);
        } else if (name === BOUNDED_LIST) {
            this._boundedWheelEvents.update((count) => count + 1);
        }
    }

    /**
     * Adds an idle transition to the log.
     */
    private logIdle(text: string): void {
        this._entryNumber += 1;
        const entry = `#${this._entryNumber} ${text}`;
        this.idleLog.update((log) => [entry, ...log].slice(0, LOG_LIMIT));
    }

    // #endregion
}
