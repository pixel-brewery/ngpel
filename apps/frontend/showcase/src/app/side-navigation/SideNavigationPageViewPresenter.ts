// #region Imports

import { computed, inject, Injectable, signal, type Signal } from '@angular/core';
import type { INavItem } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import type { ChangeEffect, Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { ISideNavigationGroup } from './ISideNavigationGroup';
import type { PanelLayout } from './PanelLayout';
import { SIDE_NAVIGATION_GROUPS } from './SIDE_NAVIGATION_GROUPS';
import { SideNavigationCommandLog } from './SideNavigationCommandLog';

// #endregion

const EXPANDED_WIDTH = 264;
const COMPACT_WIDTH = 72;
const PROJECTS: ReadonlyArray<string> = ['Spring release', 'Design review', 'Customer portal', 'Data migration', 'Mobile launch'];

const SETTINGS_ITEM: INavItem = { key: 'settings', label: 'Settings', icon: 'settings', handle: 'cmd:settings.open' };
const INBOX_ITEM: INavItem = { key: 'mail-inbox', label: 'Inbox', icon: 'chat', handle: 'cmd:mail.inbox' };
const UPLOAD_ITEM: INavItem = { key: 'mail-uploads', label: 'Uploads', icon: 'upload', handle: 'cmd:mail.uploads' };
const REPORTS_ITEM: INavItem = { key: 'mail-reports', label: 'Reports', icon: 'file-text', handle: 'cmd:mail.reports' };
const REPORT_CHILDREN: ReadonlyArray<INavItem> = [
    { key: 'mail-reports-weekly', label: 'Weekly summary', icon: 'calendar', handle: 'cmd:mail.reports.weekly' },
    { key: 'mail-reports-quarterly', label: 'Quarterly review', icon: 'list-task', handle: 'cmd:mail.reports.quarterly' },
];

const BADGE_VARIANTS: ReadonlyArray<{ readonly value: Variant; readonly label: string }> = [
    { value: 'primary', label: 'Primary' },
    { value: 'danger', label: 'Danger' },
    { value: 'info', label: 'Info' },
    { value: 'neutral', label: 'Neutral' },
];

const BADGE_EFFECTS: ReadonlyArray<{ readonly value: ChangeEffect; readonly label: string }> = [
    { value: 'roll', label: 'Roll' },
    { value: 'pop', label: 'Pop' },
    { value: 'fade', label: 'Fade' },
    { value: 'none', label: 'None' },
];

const PROGRESS_STEPS: ReadonlyArray<{ readonly value: number | null; readonly label: string }> = [
    { value: null, label: 'No progress' },
    { value: 0.4, label: '40%' },
    { value: 0.8, label: '80%' },
    { value: 1, label: 'Done' },
];

const PANEL_LAYOUTS: ReadonlyArray<{ readonly value: PanelLayout; readonly label: string }> = [
    { value: 'docked', label: 'Docked' },
    { value: 'overlay', label: 'Overlay' },
    { value: 'auto', label: 'Automatic' },
];

/**
 * The state of the side navigation page: the options of the navigation surface, the menu item demo and the
 * collapsible panel, and what the navigation reported.
 */
@Injectable()
export class SideNavigationPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _commands = inject(SideNavigationCommandLog);
    private readonly _lastCollapseRequest = signal<boolean | null>(null);
    private readonly _compact = signal(false);
    private readonly _scrollControls = signal(false);
    private readonly _shortFrame = signal(false);
    private readonly _edgeButton = signal(true);
    private readonly _shortcut = signal(true);
    private readonly _toggleDisabled = signal(false);
    private readonly _unread = signal(4);
    private readonly _badgeVariant = signal<Variant>('primary');
    private readonly _badgeEffect = signal<ChangeEffect>('roll');
    private readonly _progress = signal<number | null>(0.4);
    private readonly _inlineSubmenu = signal(false);
    private readonly _panelLayout = signal<PanelLayout>('docked');
    private readonly _panelExpanded = signal(true);
    private readonly _panelReport = signal('Nothing has been activated in the panel yet.');
    private readonly _panelOverlay = computed(() => {
        const layout = this._panelLayout();
        return layout === 'auto' ? null : layout === 'overlay';
    });
    private readonly _navigationWidth = computed(() => (this._compact() ? COMPACT_WIDTH : EXPANDED_WIDTH));
    private readonly _collapseReport = computed(() => {
        const request = this._lastCollapseRequest();
        return request === null
            ? 'collapsedChange has not reported a request yet.'
            : `collapsedChange reported ${request}: the page ${request ? 'collapsed' : 'expanded'} the navigation.`;
    });
    private readonly _commandReport = computed(() => {
        const handle = this._commands.last();
        return handle === null ? 'No cmd: entry has been executed yet.' : `The command handler executed ${handle}.`;
    });
    private readonly _panelState = computed(() => `expanded is ${this._panelExpanded()}.`);
    private readonly _setCompactCommand = command<boolean>((value) => this._compact.set(value));
    private readonly _setScrollControlsCommand = command<boolean>((value) => this._scrollControls.set(value));
    private readonly _setShortFrameCommand = command<boolean>((value) => this._shortFrame.set(value));
    private readonly _setEdgeButtonCommand = command<boolean>((value) => this._edgeButton.set(value));
    private readonly _setShortcutCommand = command<boolean>((value) => this._shortcut.set(value));
    private readonly _setToggleDisabledCommand = command<boolean>((value) => this._toggleDisabled.set(value));
    private readonly _collapseCommand = command<boolean>((collapsed) => this.onExecuteCollapseCommand(collapsed));
    private readonly _addMessageCommand = command<void>(() => this._unread.update((count) => count + 1));
    private readonly _markAllReadCommand = command<void>(() => this._unread.set(0));
    private readonly _selectBadgeVariantCommand = command<Variant>((variant) => this._badgeVariant.set(variant));
    private readonly _selectBadgeEffectCommand = command<ChangeEffect>((effect) => this._badgeEffect.set(effect));
    private readonly _selectProgressCommand = command<number | null>((progress) => this._progress.set(progress));
    private readonly _setInlineSubmenuCommand = command<boolean>((value) => this._inlineSubmenu.set(value));
    private readonly _selectPanelLayoutCommand = command<PanelLayout>((layout) => this._panelLayout.set(layout));
    private readonly _setPanelExpandedCommand = command<boolean>((value) => this._panelExpanded.set(value));
    private readonly _reportPanelCommand = command<string>((report) => this._panelReport.set(report));

    // #endregion

    // #region Properties

    /**
     * The groups of the navigation surface.
     */
    public get groups(): ReadonlyArray<ISideNavigationGroup> {
        return SIDE_NAVIGATION_GROUPS;
    }

    /**
     * The footer entry of the navigation surface.
     */
    public get settingsItem(): INavItem {
        return SETTINGS_ITEM;
    }

    /**
     * The entry whose badge the second section drives.
     */
    public get inboxItem(): INavItem {
        return INBOX_ITEM;
    }

    /**
     * The entry whose progress the second section drives.
     */
    public get uploadItem(): INavItem {
        return UPLOAD_ITEM;
    }

    /**
     * The parent entry of the inline submenu.
     */
    public get reportsItem(): INavItem {
        return REPORTS_ITEM;
    }

    /**
     * The children of the inline submenu.
     */
    public get reportChildren(): ReadonlyArray<INavItem> {
        return REPORT_CHILDREN;
    }

    /**
     * The projects listed by the collapsible panel.
     */
    public get projects(): ReadonlyArray<string> {
        return PROJECTS;
    }

    /**
     * The width of the panel column while it is docked and expanded.
     */
    public get expandedWidth(): number {
        return EXPANDED_WIDTH;
    }

    /**
     * The width of the panel column while it is collapsed or overlays the content.
     */
    public get compactWidth(): number {
        return COMPACT_WIDTH;
    }

    /**
     * The selectable badge colors.
     */
    public get badgeVariants(): ReadonlyArray<{ readonly value: Variant; readonly label: string }> {
        return BADGE_VARIANTS;
    }

    /**
     * The selectable badge motions.
     */
    public get badgeEffects(): ReadonlyArray<{ readonly value: ChangeEffect; readonly label: string }> {
        return BADGE_EFFECTS;
    }

    /**
     * The selectable upload progress steps.
     */
    public get progressSteps(): ReadonlyArray<{ readonly value: number | null; readonly label: string }> {
        return PROGRESS_STEPS;
    }

    /**
     * The selectable panel layouts.
     */
    public get panelLayouts(): ReadonlyArray<{ readonly value: PanelLayout; readonly label: string }> {
        return PANEL_LAYOUTS;
    }

    /**
     * Whether the navigation surface shows icons only.
     */
    public get compact(): Signal<boolean> {
        return this._compact.asReadonly();
    }

    /**
     * Whether the navigation surface uses the Mosaik scroll controls.
     */
    public get scrollControls(): Signal<boolean> {
        return this._scrollControls.asReadonly();
    }

    /**
     * Whether the frame of the first section is short enough to overflow.
     */
    public get shortFrame(): Signal<boolean> {
        return this._shortFrame.asReadonly();
    }

    /**
     * Whether the collapse toggle uses the enlarged edge target.
     */
    public get edgeButton(): Signal<boolean> {
        return this._edgeButton.asReadonly();
    }

    /**
     * Whether the collapse toggle listens to Ctrl/Cmd+B.
     */
    public get shortcut(): Signal<boolean> {
        return this._shortcut.asReadonly();
    }

    /**
     * Whether the collapse toggle is disabled.
     */
    public get toggleDisabled(): Signal<boolean> {
        return this._toggleDisabled.asReadonly();
    }

    /**
     * The number of unread messages shown by the inbox badge.
     */
    public get unread(): Signal<number> {
        return this._unread.asReadonly();
    }

    /**
     * The color of the inbox badge.
     */
    public get badgeVariant(): Signal<Variant> {
        return this._badgeVariant.asReadonly();
    }

    /**
     * How the inbox badge moves between values.
     */
    public get badgeEffect(): Signal<ChangeEffect> {
        return this._badgeEffect.asReadonly();
    }

    /**
     * The progress of the upload entry.
     */
    public get progress(): Signal<number | null> {
        return this._progress.asReadonly();
    }

    /**
     * Whether the reports entry opens an inline submenu.
     */
    public get inlineSubmenu(): Signal<boolean> {
        return this._inlineSubmenu.asReadonly();
    }

    /**
     * How the collapsible panel decides whether it overlays the content.
     */
    public get panelLayout(): Signal<PanelLayout> {
        return this._panelLayout.asReadonly();
    }

    /**
     * The overlay input of the collapsible panel: `null` follows the application breakpoint.
     */
    public get panelOverlay(): Signal<boolean | null> {
        return this._panelOverlay;
    }

    /**
     * Whether the collapsible panel is expanded.
     */
    public get panelExpanded(): Signal<boolean> {
        return this._panelExpanded.asReadonly();
    }

    /**
     * The last activation inside or beside the collapsible panel.
     */
    public get panelReport(): Signal<string> {
        return this._panelReport.asReadonly();
    }

    /**
     * The width of the navigation column.
     */
    public get navigationWidth(): Signal<number> {
        return this._navigationWidth;
    }

    /**
     * Describes the last state the collapse toggle requested.
     */
    public get collapseReport(): Signal<string> {
        return this._collapseReport;
    }

    /**
     * Describes the last command the navigation executed.
     */
    public get commandReport(): Signal<string> {
        return this._commandReport;
    }

    /**
     * Describes the expanded state the panel reports.
     */
    public get panelState(): Signal<string> {
        return this._panelState;
    }

    /**
     * Sets whether the navigation surface shows icons only.
     */
    public get setCompactCommand(): Command<boolean> {
        return this._setCompactCommand;
    }

    /**
     * Sets whether the navigation surface uses the Mosaik scroll controls.
     */
    public get setScrollControlsCommand(): Command<boolean> {
        return this._setScrollControlsCommand;
    }

    /**
     * Sets whether the frame of the first section is short enough to overflow.
     */
    public get setShortFrameCommand(): Command<boolean> {
        return this._setShortFrameCommand;
    }

    /**
     * Sets whether the collapse toggle uses the enlarged edge target.
     */
    public get setEdgeButtonCommand(): Command<boolean> {
        return this._setEdgeButtonCommand;
    }

    /**
     * Sets whether the collapse toggle listens to Ctrl/Cmd+B.
     */
    public get setShortcutCommand(): Command<boolean> {
        return this._setShortcutCommand;
    }

    /**
     * Sets whether the collapse toggle is disabled.
     */
    public get setToggleDisabledCommand(): Command<boolean> {
        return this._setToggleDisabledCommand;
    }

    /**
     * Applies the state the collapse toggle requested.
     */
    public get collapseCommand(): Command<boolean> {
        return this._collapseCommand;
    }

    /**
     * Adds one unread message to the inbox badge.
     */
    public get addMessageCommand(): Command<void> {
        return this._addMessageCommand;
    }

    /**
     * Marks every message as read.
     */
    public get markAllReadCommand(): Command<void> {
        return this._markAllReadCommand;
    }

    /**
     * Chooses the color of the inbox badge.
     */
    public get selectBadgeVariantCommand(): Command<Variant> {
        return this._selectBadgeVariantCommand;
    }

    /**
     * Chooses how the inbox badge moves between values.
     */
    public get selectBadgeEffectCommand(): Command<ChangeEffect> {
        return this._selectBadgeEffectCommand;
    }

    /**
     * Chooses the progress of the upload entry.
     */
    public get selectProgressCommand(): Command<number | null> {
        return this._selectProgressCommand;
    }

    /**
     * Sets whether the reports entry opens an inline submenu.
     */
    public get setInlineSubmenuCommand(): Command<boolean> {
        return this._setInlineSubmenuCommand;
    }

    /**
     * Chooses how the collapsible panel decides whether it overlays the content.
     */
    public get selectPanelLayoutCommand(): Command<PanelLayout> {
        return this._selectPanelLayoutCommand;
    }

    /**
     * Follows the expanded state of the collapsible panel.
     */
    public get setPanelExpandedCommand(): Command<boolean> {
        return this._setPanelExpandedCommand;
    }

    /**
     * Reports an activation inside or beside the collapsible panel.
     */
    public get reportPanelCommand(): Command<string> {
        return this._reportPanelCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteCollapseCommand(collapsed: boolean): void {
        this._lastCollapseRequest.set(collapsed);
        this._compact.set(collapsed);
    }

    // #endregion
}
