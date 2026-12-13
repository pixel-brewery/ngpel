// #region Imports

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    NAV_HANDLE_HANDLER,
    NavigationHandleDispatcher,
    NavigationManager,
    type INavHandleHandler,
    type INavItem,
} from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import type { ChangeEffect, Variant } from '@pixel-brewery/mosaik-elements-foundation/controls';
import {
    CollapsibleNavigationPanelComponent,
    NavigationCollapseToggleComponent,
    NavigationComponent,
    NavigationMenuComponent,
    NavigationMenuGroupComponent,
    NavigationMenuItemComponent,
} from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { SIDE_NAVIGATION_GROUPS } from './SIDE_NAVIGATION_GROUPS';
import { SideNavigationCommandLog } from './SideNavigationCommandLog';

// #endregion

const EXPANDED_WIDTH = 264;
const COMPACT_WIDTH = 72;
const PROJECTS = ['Spring release', 'Design review', 'Customer portal', 'Data migration', 'Mobile launch'];

/**
 * The application navigation building blocks, one section per use case:
 *
 * - `ngp-navigation` with brand, menu groups, items and footer, switched between labelled and icon-only form by
 *   `ngp-navigation-collapse-toggle`;
 * - `ngp-navigation-menu-item` with its badge, badge motion, progress fill and inline submenu;
 * - `ngp-collapsible-navigation-panel`, docked or overlaying the content beside it.
 */
@Component({
    selector: 'app-side-navigation-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CollapsibleNavigationPanelComponent,
        DemoPageComponent,
        DemoSectionComponent,
        IconComponent,
        MenuComponent,
        MenuItemComponent,
        NavigationCollapseToggleComponent,
        NavigationComponent,
        NavigationMenuComponent,
        NavigationMenuGroupComponent,
        NavigationMenuItemComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [
        SideNavigationCommandLog,
        NavigationHandleDispatcher,
        NavigationManager,
        {
            provide: NAV_HANDLE_HANDLER,
            multi: true,
            useFactory: (): INavHandleHandler => {
                const log = inject(SideNavigationCommandLog);
                return { scheme: 'cmd', execute: (handle) => log.record(handle.raw) };
            },
        },
    ],
    template: `
        <app-demo-page
            heading="Side navigation"
            description="The building blocks of an application navigation: a navigation surface with brand, groups, items and footer, its collapse toggle and a collapsible page-level panel. Every item is an INavItem; route entries navigate, cmd entries are answered by a command handler of this page."
        >
            <app-demo-section
                heading="1. Navigation surface and collapse toggle"
                description="Collapse the navigation with the round toggle on its edge, the switch below or the keyboard shortcut. Overview is the route of this page and therefore active; the other showcase pages really navigate away. Shorten the frame to see the overflow, with native or Mosaik scroll controls."
            >
                <mosaik-toggle-switch appDemoControls label="Compact" [isChecked]="compact()" (checked)="compact.set(true)" (unchecked)="compact.set(false)" />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Scroll controls"
                    [isChecked]="scrollControls()"
                    (checked)="scrollControls.set(true)"
                    (unchecked)="scrollControls.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Short frame"
                    [isChecked]="shortFrame()"
                    (checked)="shortFrame.set(true)"
                    (unchecked)="shortFrame.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Edge button"
                    [isChecked]="edgeButton()"
                    (checked)="edgeButton.set(true)"
                    (unchecked)="edgeButton.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Shortcut Ctrl/Cmd+B"
                    [isChecked]="shortcut()"
                    (checked)="shortcut.set(true)"
                    (unchecked)="shortcut.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Toggle disabled"
                    [isChecked]="toggleDisabled()"
                    (checked)="toggleDisabled.set(true)"
                    (unchecked)="toggleDisabled.set(false)"
                />
                <mosaik-card class="block min-w-0">
                    <div class="relative flex min-w-0 overflow-hidden" [style.height.px]="shortFrame() ? 300 : 560">
                        <div class="h-full shrink-0" [style.width.px]="navigationWidth()">
                            <ngp-navigation
                                #navigation
                                id="side-navigation-demo"
                                ariaLabel="Workspace"
                                [compact]="compact()"
                                [showScrollControls]="scrollControls()"
                            >
                                <div ngpNavigationBrand class="flex min-w-0 items-center gap-2">
                                    <mosaik-icon icon="sparkle" />
                                    @if (!compact()) {
                                        <mosaik-text text="Atlas workspace" [truncate]="true" />
                                    }
                                </div>
                                <ngp-navigation-menu ngpNavigationContent [compact]="compact()">
                                    @for (group of groups; track group.key) {
                                        <ngp-navigation-menu-group [label]="group.label" [testId]="group.key" [compact]="compact()">
                                            @for (item of group.items; track item.key) {
                                                <ngp-navigation-menu-item
                                                    [item]="item"
                                                    [label]="item.label"
                                                    [badge]="item.badge ?? null"
                                                    [compact]="compact()"
                                                />
                                            }
                                        </ngp-navigation-menu-group>
                                    }
                                </ngp-navigation-menu>
                                <ngp-navigation-menu ngpNavigationFooter [compact]="compact()">
                                    <ngp-navigation-menu-item [item]="settingsItem" [label]="settingsItem.label" [compact]="compact()" />
                                </ngp-navigation-menu>
                            </ngp-navigation>
                        </div>
                        <ngp-navigation-collapse-toggle
                            testId="side-navigation-toggle"
                            [navigation]="navigation"
                            [collapsed]="compact()"
                            [label]="compact() ? 'Expand navigation' : 'Collapse navigation'"
                            [shortcutKey]="shortcut() ? 'b' : ''"
                            [edgeButton]="edgeButton()"
                            [disabled]="toggleDisabled()"
                            [style.--ngp-navigation-collapse-toggle-x]="navigationWidth() + 'px'"
                            [style.--ngp-navigation-collapse-toggle-y]="'32px'"
                            (collapsedChange)="onCollapsedChange($event)"
                        />
                        <div class="flex min-w-0 flex-1 flex-col gap-2 p-6">
                            <mosaik-text [text]="collapseReport()" [wrap]="true" />
                            <mosaik-text [text]="commandReport()" [readonly]="true" [wrap]="true" />
                        </div>
                    </div>
                </mosaik-card>
            </app-demo-section>

            <app-demo-section
                heading="2. Menu items"
                description="Add messages to see the badge count change with the chosen motion, pick a badge color, fill the upload item with progress and open the inline submenu of Reports."
            >
                <mosaik-button appDemoControls label="Add message" icon="add" (click)="addMessage()" />
                <mosaik-button appDemoControls label="Mark all read" appearance="plain" icon="checkmark" (click)="unread.set(0)" />
                <mosaik-segment appDemoControls aria-label="Badge color">
                    @for (option of badgeVariants; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="badgeVariant() === option.value"
                            (checked)="badgeVariant.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Badge motion">
                    @for (option of badgeEffects; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="badgeEffect() === option.value"
                            (checked)="badgeEffect.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Upload progress">
                    @for (option of progressSteps; track option.label) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.label"
                            [isChecked]="progress() === option.value"
                            (checked)="progress.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Inline submenu"
                    [isChecked]="inlineSubmenu()"
                    (checked)="inlineSubmenu.set(true)"
                    (unchecked)="inlineSubmenu.set(false)"
                />
                <div class="flex min-w-0 flex-wrap items-start gap-6">
                    <mosaik-card class="block w-[280px] max-w-full">
                        <ngp-navigation-menu>
                            <ngp-navigation-menu-group label="Mail" testId="mail">
                                <ngp-navigation-menu-item
                                    [item]="inboxItem"
                                    [label]="inboxItem.label"
                                    [badge]="unread() || null"
                                    [badgeVariant]="badgeVariant()"
                                    [badgeEffect]="badgeEffect()"
                                />
                                <ngp-navigation-menu-item [item]="uploadItem" [label]="uploadItem.label" [progress]="progress()" />
                                <ngp-navigation-menu-item [item]="reportsItem" [label]="reportsItem.label" [menuMode]="inlineSubmenu() ? 'inline' : undefined">
                                    @if (inlineSubmenu()) {
                                        @for (child of reportChildren; track child.key) {
                                            <ngp-navigation-menu-item slot="submenu" [item]="child" [label]="child.label" />
                                        }
                                    }
                                </ngp-navigation-menu-item>
                            </ngp-navigation-menu-group>
                        </ngp-navigation-menu>
                    </mosaik-card>
                    <div class="flex min-w-0 flex-1 flex-col gap-2">
                        <mosaik-text [text]="unread() + ' unread messages; the badge disappears at zero.'" [wrap]="true" />
                        <mosaik-text [text]="commandReport()" [readonly]="true" [wrap]="true" />
                    </div>
                </div>
            </app-demo-section>

            <app-demo-section
                heading="3. Collapsible navigation panel"
                description="A page-level panel with its own scrolling, an action in its header and a compact rail when collapsed. In overlay mode the expanded panel lies over the content beside it, which becomes inert; a click on the scrim or Escape collapses it. Automatic follows the application breakpoint."
            >
                <mosaik-segment appDemoControls aria-label="Panel layout">
                    @for (option of panelLayouts; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="panelLayout() === option.value"
                            (checked)="panelLayout.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Expanded"
                    [isChecked]="panelExpanded()"
                    (checked)="panelExpanded.set(true)"
                    (unchecked)="panelExpanded.set(false)"
                />
                <mosaik-card class="block min-w-0">
                    <div class="relative flex h-[420px] min-w-0 overflow-hidden">
                        <div class="h-full shrink-0" [style.width.px]="panelExpanded() && !panel.isOverlayOpen() ? expandedWidth : compactWidth">
                            <ngp-collapsible-navigation-panel
                                #panel
                                title="Projects"
                                contentId="side-navigation-panel-content"
                                expandLabel="Expand projects"
                                collapseLabel="Collapse projects"
                                [overlay]="panelOverlay()"
                                [(expanded)]="panelExpanded"
                            >
                                <mosaik-button
                                    ngpCollapsibleNavigationPanelAction
                                    appearance="plain"
                                    size="small"
                                    icon="add"
                                    aria-label="New project"
                                    (click)="panelReport.set('The header action asked for a new project.')"
                                />
                                <mosaik-menu label="Projects">
                                    @for (project of projects; track project) {
                                        <mosaik-menu-item
                                            [label]="project"
                                            icon="folder"
                                            (activated)="panelReport.set('Opened ' + project + ' from the expanded panel.')"
                                        />
                                    }
                                </mosaik-menu>
                                <mosaik-button
                                    ngpCollapsibleNavigationPanelCollapsedAction
                                    appearance="plain"
                                    size="small"
                                    icon="add"
                                    aria-label="New project"
                                    (click)="panelReport.set('The collapsed action asked for a new project.')"
                                />
                                <div ngpCollapsibleNavigationPanelCollapsed class="flex flex-col items-center gap-2 py-2">
                                    @for (project of projects; track project) {
                                        <mosaik-button
                                            appearance="plain"
                                            icon="folder"
                                            [attr.aria-label]="project"
                                            (click)="panelReport.set('Opened ' + project + ' from the compact rail.')"
                                        />
                                    }
                                </div>
                            </ngp-collapsible-navigation-panel>
                        </div>
                        <div class="flex min-w-0 flex-1 flex-col gap-2 p-6" [attr.inert]="panel.isOverlayOpen() ? '' : null">
                            <mosaik-text [text]="panelState()" [wrap]="true" />
                            <mosaik-text [text]="panelReport()" [readonly]="true" [wrap]="true" />
                            <mosaik-button label="Content action" appearance="outline" (click)="panelReport.set('The content beside the panel was clicked.')" />
                        </div>
                    </div>
                </mosaik-card>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class SideNavigationPageComponent {
    // #region Fields

    private readonly _commands = inject(SideNavigationCommandLog);
    private readonly _lastCollapseRequest = signal<boolean | null>(null);

    // #endregion

    // #region Properties

    /**
     * The groups of the navigation surface.
     */
    protected readonly groups = SIDE_NAVIGATION_GROUPS;

    /**
     * The footer entry of the navigation surface.
     */
    protected readonly settingsItem: INavItem = { key: 'settings', label: 'Settings', icon: 'settings', handle: 'cmd:settings.open' };

    /**
     * The entry whose badge the second section drives.
     */
    protected readonly inboxItem: INavItem = { key: 'mail-inbox', label: 'Inbox', icon: 'chat', handle: 'cmd:mail.inbox' };

    /**
     * The entry whose progress the second section drives.
     */
    protected readonly uploadItem: INavItem = { key: 'mail-uploads', label: 'Uploads', icon: 'upload', handle: 'cmd:mail.uploads' };

    /**
     * The parent entry of the inline submenu.
     */
    protected readonly reportsItem: INavItem = { key: 'mail-reports', label: 'Reports', icon: 'file-text', handle: 'cmd:mail.reports' };

    /**
     * The children of the inline submenu.
     */
    protected readonly reportChildren: ReadonlyArray<INavItem> = [
        { key: 'mail-reports-weekly', label: 'Weekly summary', icon: 'calendar', handle: 'cmd:mail.reports.weekly' },
        { key: 'mail-reports-quarterly', label: 'Quarterly review', icon: 'list-task', handle: 'cmd:mail.reports.quarterly' },
    ];

    /**
     * The projects listed by the collapsible panel.
     */
    protected readonly projects = PROJECTS;

    /**
     * The width of the panel column while it is docked and expanded.
     */
    protected readonly expandedWidth = EXPANDED_WIDTH;

    /**
     * The width of the panel column while it is collapsed or overlays the content.
     */
    protected readonly compactWidth = COMPACT_WIDTH;

    /**
     * Whether the navigation surface shows icons only.
     */
    protected readonly compact = signal(false);

    /**
     * Whether the navigation surface uses the Mosaik scroll controls.
     */
    protected readonly scrollControls = signal(false);

    /**
     * Whether the frame of the first section is short enough to overflow.
     */
    protected readonly shortFrame = signal(false);

    /**
     * Whether the collapse toggle uses the enlarged edge target.
     */
    protected readonly edgeButton = signal(true);

    /**
     * Whether the collapse toggle listens to Ctrl/Cmd+B.
     */
    protected readonly shortcut = signal(true);

    /**
     * Whether the collapse toggle is disabled.
     */
    protected readonly toggleDisabled = signal(false);

    /**
     * The number of unread messages shown by the inbox badge.
     */
    protected readonly unread = signal(4);

    /**
     * The color of the inbox badge.
     */
    protected readonly badgeVariant = signal<Variant>('primary');

    /**
     * How the inbox badge moves between values.
     */
    protected readonly badgeEffect = signal<ChangeEffect>('roll');

    /**
     * The progress of the upload entry.
     */
    protected readonly progress = signal<number | null>(0.4);

    /**
     * Whether the reports entry opens an inline submenu.
     */
    protected readonly inlineSubmenu = signal(false);

    /**
     * The selectable badge colors.
     */
    protected readonly badgeVariants: ReadonlyArray<{ readonly value: Variant; readonly label: string }> = [
        { value: 'primary', label: 'Primary' },
        { value: 'danger', label: 'Danger' },
        { value: 'info', label: 'Info' },
        { value: 'neutral', label: 'Neutral' },
    ];

    /**
     * The selectable badge motions.
     */
    protected readonly badgeEffects: ReadonlyArray<{ readonly value: ChangeEffect; readonly label: string }> = [
        { value: 'roll', label: 'Roll' },
        { value: 'pop', label: 'Pop' },
        { value: 'fade', label: 'Fade' },
        { value: 'none', label: 'None' },
    ];

    /**
     * The selectable upload progress steps.
     */
    protected readonly progressSteps: ReadonlyArray<{ readonly value: number | null; readonly label: string }> = [
        { value: null, label: 'No progress' },
        { value: 0.4, label: '40%' },
        { value: 0.8, label: '80%' },
        { value: 1, label: 'Done' },
    ];

    /**
     * How the collapsible panel decides whether it overlays the content.
     */
    protected readonly panelLayout = signal<'auto' | 'docked' | 'overlay'>('docked');

    /**
     * The selectable panel layouts.
     */
    protected readonly panelLayouts: ReadonlyArray<{ readonly value: 'auto' | 'docked' | 'overlay'; readonly label: string }> = [
        { value: 'docked', label: 'Docked' },
        { value: 'overlay', label: 'Overlay' },
        { value: 'auto', label: 'Automatic' },
    ];

    /**
     * The overlay input of the collapsible panel: `null` follows the application breakpoint.
     */
    protected readonly panelOverlay = computed(() => {
        const layout = this.panelLayout();
        return layout === 'auto' ? null : layout === 'overlay';
    });

    /**
     * Whether the collapsible panel is expanded; bound in both directions.
     */
    protected readonly panelExpanded = signal(true);

    /**
     * The last activation inside or beside the collapsible panel.
     */
    protected readonly panelReport = signal('Nothing has been activated in the panel yet.');

    /**
     * The width of the navigation column.
     */
    protected readonly navigationWidth = computed(() => (this.compact() ? COMPACT_WIDTH : EXPANDED_WIDTH));

    /**
     * Describes the last state the collapse toggle requested.
     */
    protected readonly collapseReport = computed(() => {
        const request = this._lastCollapseRequest();
        return request === null
            ? 'collapsedChange has not reported a request yet.'
            : `collapsedChange reported ${request}: the page ${request ? 'collapsed' : 'expanded'} the navigation.`;
    });

    /**
     * Describes the last command the navigation executed.
     */
    protected readonly commandReport = computed(() => {
        const handle = this._commands.last();
        return handle === null ? 'No cmd: entry has been executed yet.' : `The command handler executed ${handle}.`;
    });

    /**
     * Describes the expanded state the panel reports through its two-way binding.
     */
    protected readonly panelState = computed(() => `expanded is ${this.panelExpanded()}.`);

    // #endregion

    // #region Methods

    /**
     * Applies the state the collapse toggle requested.
     *
     * @param collapsed The requested state.
     */
    protected onCollapsedChange(collapsed: boolean): void {
        this._lastCollapseRequest.set(collapsed);
        this.compact.set(collapsed);
    }

    /**
     * Adds one unread message to the inbox badge.
     */
    protected addMessage(): void {
        this.unread.update((count) => count + 1);
    }

    // #endregion
}
