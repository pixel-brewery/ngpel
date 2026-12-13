// #region Imports

import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { DrawerService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import type { Appearance, Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import { RailActionComponent, RailActionsComponent, RailComponent, RailContentDirective } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { RailDrawerSampleComponent } from './RailDrawerSampleComponent';

// #endregion

const OPEN_WIDTH = 320;
const ACTIONS_WIDTH = 56;

/**
 * `ngp-rail` with its actions and independently declared content, one section per use case:
 *
 * - a docked rail beside a document: every action state, the action without a target, content that disappears while
 *   it is shown and the sheet presentation;
 * - a rail in the rail column of a drawer, using the adaptive drawer layout.
 */
@Component({
    selector: 'app-rail-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        DemoPageComponent,
        DemoSectionComponent,
        RailActionComponent,
        RailActionsComponent,
        RailComponent,
        RailContentDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [DrawerService],
    template: `
        <app-demo-page
            heading="Rail"
            description="A compact column of actions beside a surface. An action opens the content registered under its target key in place of the actions; the back action returns to them. Content is declared independently of the actions and found by its key."
        >
            <app-demo-section
                heading="1. Docked rail"
                description="Open a panel with Notes, Comments or History. Attachments has no registered content and stays disabled; Share has no target, so the page handles its click. Removing the History content while it is open returns the rail to its actions. Floating presents the content in a sheet instead."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Floating"
                    [isChecked]="floating()"
                    (checked)="floating.set(true)"
                    (unchecked)="floating.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Notes visible"
                    [isChecked]="notesVisible()"
                    (checked)="notesVisible.set(true)"
                    (unchecked)="notesVisible.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Comments loading"
                    [isChecked]="commentsLoading()"
                    (checked)="commentsLoading.set(true)"
                    (unchecked)="commentsLoading.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="History disabled"
                    [isChecked]="historyDisabled()"
                    (checked)="historyDisabled.set(true)"
                    (unchecked)="historyDisabled.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="History content registered"
                    [isChecked]="historyRegistered()"
                    (checked)="historyRegistered.set(true)"
                    (unchecked)="historyRegistered.set(false)"
                />
                <mosaik-segment appDemoControls aria-label="Action appearance">
                    @for (option of appearances; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="appearance() === option.value"
                            (checked)="appearance.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Action color">
                    @for (option of variants; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="variant() === option.value"
                            (checked)="variant.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-button appDemoControls label="Open comments from the page" appearance="outline" (click)="rail.activateContent('comments')" />
                <mosaik-card class="block min-w-0">
                    <div class="flex h-[420px] min-w-0 gap-4 p-2">
                        <div class="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto p-2">
                            <mosaik-text text="Spring release plan" [wrap]="true" />
                            <mosaik-text
                                text="The spring release bundles the new reporting module, the redesigned settings and the faster export. Katherine Johnson owns the schedule; Margaret Hamilton reviews every change that touches the export."
                                [readonly]="true"
                                [wrap]="true"
                            />
                            <mosaik-text
                                text="Feature freeze is two weeks before the release. After that only fixes for confirmed defects are merged, each with a note in the release log."
                                [readonly]="true"
                                [wrap]="true"
                            />
                            <mosaik-text [text]="railReport()" [wrap]="true" />
                            <mosaik-text
                                [text]="'activeContentKey is ' + (rail.activeContentKey() ?? 'null') + '; isFloating is ' + rail.isFloating() + '.'"
                                [readonly]="true"
                                [wrap]="true"
                            />
                        </div>
                        <div class="h-full shrink-0" [style.width.px]="rail.activeContentKey() !== null && !rail.isFloating() ? openWidth : actionsWidth">
                            <ngp-rail
                                #rail
                                backLabel="Back to actions"
                                closeLabel="Close panel"
                                backTestId="rail-back"
                                closeTestId="rail-close"
                                [floating]="floating()"
                            >
                                <ngp-rail-actions>
                                    <ngp-rail-action
                                        target="notes"
                                        label="Notes"
                                        floatingLabel="Notes"
                                        icon="pen"
                                        testId="rail-notes"
                                        [visible]="notesVisible()"
                                        [appearance]="appearance()"
                                        [variant]="variant()"
                                    />
                                    <ngp-rail-action
                                        target="comments"
                                        label="Comments"
                                        floatingLabel="Comments"
                                        icon="chat"
                                        skeletonTestId="rail-comments-loading"
                                        [loading]="commentsLoading()"
                                        [appearance]="appearance()"
                                        [variant]="variant()"
                                    />
                                    <ngp-rail-action
                                        target="history"
                                        label="History"
                                        floatingLabel="History"
                                        icon="clock"
                                        [disabled]="historyDisabled()"
                                        [appearance]="appearance()"
                                        [variant]="variant()"
                                    />
                                    <ngp-rail-action target="attachments" label="Attachments" icon="attach" [appearance]="appearance()" [variant]="variant()" />
                                    <ngp-rail-action
                                        label="Share"
                                        icon="share"
                                        [appearance]="appearance()"
                                        [variant]="variant()"
                                        (click)="railReport.set('Share has no target: the page handled its click.')"
                                    />
                                </ngp-rail-actions>
                                <div ngpRailContent="notes" class="flex min-w-0 flex-col gap-2">
                                    <mosaik-text text="Notes" [wrap]="true" />
                                    <mosaik-text text="Confirm the export limits with the reporting team." [readonly]="true" [wrap]="true" />
                                    <mosaik-text text="Draft the release announcement by Friday." [readonly]="true" [wrap]="true" />
                                </div>
                                <div ngpRailContent="comments" class="flex min-w-0 flex-col gap-2">
                                    <mosaik-text text="Comments" [wrap]="true" />
                                    <mosaik-text text="Ada Lovelace: The settings redesign is ready for review." [readonly]="true" [wrap]="true" />
                                    <mosaik-text text="Alan Turing: Export is twice as fast on the sample data." [readonly]="true" [wrap]="true" />
                                </div>
                                @if (historyRegistered()) {
                                    <div ngpRailContent="history" class="flex min-w-0 flex-col gap-2">
                                        <mosaik-text text="History" [wrap]="true" />
                                        <mosaik-text text="Grace Hopper moved the freeze date." [readonly]="true" [wrap]="true" />
                                        <mosaik-text text="Katherine Johnson created the plan." [readonly]="true" [wrap]="true" />
                                    </div>
                                }
                            </ngp-rail>
                        </div>
                    </div>
                </mosaik-card>
            </app-demo-section>

            <app-demo-section
                heading="2. Rail in a drawer"
                description="The rail sits in the rail column of a drawer and uses the adaptive drawer layout: opening a panel widens the drawer by the panel width and going back restores it. Below the medium breakpoint the actions float above the drawer footer and panels open in a sheet."
            >
                <mosaik-button appDemoControls label="Open ticket drawer" icon="panel-right" (click)="openDrawer()" />
                <mosaik-text [text]="drawerReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class RailPageComponent {
    // #region Fields

    private readonly _drawers = inject(DrawerService);
    private _openedDrawers = 0;

    // #endregion

    // #region Properties

    /**
     * The width of the rail column while a panel is docked open.
     */
    protected readonly openWidth = OPEN_WIDTH;

    /**
     * The width of the rail column while it shows its actions.
     */
    protected readonly actionsWidth = ACTIONS_WIDTH;

    /**
     * Whether the rail presents its content in a sheet.
     */
    protected readonly floating = signal(false);

    /**
     * Whether the notes action takes part in the rail.
     */
    protected readonly notesVisible = signal(true);

    /**
     * Whether the comments action shows its loading placeholder.
     */
    protected readonly commentsLoading = signal(false);

    /**
     * Whether the history action is unavailable.
     */
    protected readonly historyDisabled = signal(false);

    /**
     * Whether the history content is declared.
     */
    protected readonly historyRegistered = signal(true);

    /**
     * The appearance of every action.
     */
    protected readonly appearance = signal<Appearance>('solid');

    /**
     * The color of every action.
     */
    protected readonly variant = signal<Variant>('neutral');

    /**
     * The selectable action appearances.
     */
    protected readonly appearances: ReadonlyArray<{ readonly value: Appearance; readonly label: string }> = [
        { value: 'solid', label: 'Solid' },
        { value: 'soft', label: 'Soft' },
        { value: 'outline', label: 'Outline' },
        { value: 'plain', label: 'Plain' },
    ];

    /**
     * The selectable action colors.
     */
    protected readonly variants: ReadonlyArray<{ readonly value: Variant; readonly label: string }> = [
        { value: 'neutral', label: 'Neutral' },
        { value: 'primary', label: 'Primary' },
    ];

    /**
     * The last action the page handled itself.
     */
    protected readonly railReport = signal('The page has not handled an action yet.');

    /**
     * Describes the drawers the second section opened.
     */
    protected readonly drawerReport = signal('No drawer has been opened yet.');

    // #endregion

    // #region Methods

    /**
     * Opens the ticket drawer with its rail.
     */
    protected openDrawer(): void {
        const ref = this._drawers.show(RailDrawerSampleComponent, {
            size: { width: '28rem' },
            maxSize: { width: '96vw' },
        });
        this._openedDrawers++;
        this.drawerReport.set(`Opened drawer ${ref.id}; ${this._openedDrawers} opened so far.`);
    }

    // #endregion
}
