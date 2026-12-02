import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular';
import type { INavItem } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import { createShell } from '@pixel-brewery/mosaik-elements-angular/cdk/shell';
import {
    CollapsibleNavigationPanelComponent,
    NavigationCollapseToggleComponent,
    NavigationComponent,
    NavigationMenuComponent,
    NavigationMenuGroupComponent,
    NavigationMenuItemComponent,
} from '@pixel-brewery/ngpel-ui';

@Component({
    selector: 'app-navigation-fixture',
    imports: [
        ButtonComponent,
        CollapsibleNavigationPanelComponent,
        NavigationCollapseToggleComponent,
        NavigationComponent,
        NavigationMenuComponent,
        NavigationMenuGroupComponent,
        NavigationMenuItemComponent,
    ],
    changeDetection: ChangeDetectionStrategy.OnPush,
    styles: `
        section {
            position: relative;
            min-height: calc(var(--mosaik-layout-space) * 16);
        }
        ngp-navigation {
            display: block;
            width: var(--app-nav-width);
        }
        .panel-demo {
            display: grid;
            grid-template-columns: var(--app-panel-width) 1fr;
            overflow: clip;
        }
        .panel-workspace {
            padding: var(--mosaik-layout-space);
        }
    `,
    template: `
        <h2>Collapsible navigation</h2>
        <section [style.--app-nav-width]="shell.navigation.isCollapsed() ? '4rem' : '14rem'">
            <ngp-navigation #navigation id="fixture-navigation" ariaLabel="Fixture navigation" [compact]="shell.navigation.isCollapsed()">
                <strong ngpNavigationBrand>{{ shell.navigation.isCollapsed() ? 'N' : 'ngpel' }}</strong>
                <ngp-navigation-menu ngpNavigationContent [compact]="shell.navigation.isCollapsed()">
                    <ngp-navigation-menu-item [item]="home" [label]="home.label" [compact]="shell.navigation.isCollapsed()" />
                    <ngp-navigation-menu-group testId="fixture-group" label="Workspace" [compact]="shell.navigation.isCollapsed()">
                        @for (item of items; track item.key) {
                            <ngp-navigation-menu-item
                                [item]="item"
                                [label]="item.label"
                                [badge]="item.key === 'fixture-projects' ? openProjects() : null"
                                [compact]="shell.navigation.isCollapsed()"
                            />
                        }
                        <ngp-navigation-menu-item menuMode="inline" [item]="reports" [label]="reports.label" [compact]="shell.navigation.isCollapsed()">
                            @for (item of reportItems; track item.key) {
                                <ngp-navigation-menu-item [item]="item" [label]="item.label" [compact]="shell.navigation.isCollapsed()" />
                            }
                        </ngp-navigation-menu-item>
                    </ngp-navigation-menu-group>
                </ngp-navigation-menu>
            </ngp-navigation>
            @if (!shell.isOverlay()) {
                <ngp-navigation-collapse-toggle
                    [navigation]="navigation"
                    [collapsed]="shell.navigation.isCollapsed()"
                    [label]="shell.navigation.isCollapsed() ? 'Expand navigation' : 'Collapse navigation'"
                    shortcutKey="b"
                    (collapsedChange)="shell.navigation.toggleCollapsed()"
                />
            }
        </section>
        <section class="panel-demo" [style.--app-panel-width]="!shell.isOverlay() && panelExpanded() ? '16.5rem' : '4.5rem'">
            <ngp-collapsible-navigation-panel
                #panel
                title="Section navigation"
                contentId="fixture-panel-navigation"
                expandLabel="Expand section navigation"
                collapseLabel="Collapse section navigation"
                [(expanded)]="panelExpanded"
            >
                <mosaik-button label="Expanded section" />
                <mosaik-button ngpCollapsibleNavigationPanelCollapsed label="Compact section" />
            </ngp-collapsible-navigation-panel>
            <div class="panel-workspace" [attr.inert]="panel.isOverlayOpen() ? '' : null">
                <mosaik-button label="Workspace action" (click)="openProjects.set(openProjects() + 1)" />
            </div>
        </section>
    `,
})
export class NavigationFixture {
    protected readonly shell = createShell({ navigation: { defaultOpen: true, storageKeys: { collapsed: 'fixture-navigation-compact' } } });
    protected readonly panelExpanded = signal(false);
    protected readonly openProjects = signal(8);
    protected readonly home: INavItem = { key: 'fixture-home', label: 'Home', icon: 'home', handle: 'route:/home' };
    protected readonly items: ReadonlyArray<INavItem> = [
        { key: 'fixture-projects', label: 'Projects', icon: 'folder', handle: 'route:/projects' },
        { key: 'fixture-people', label: 'People', icon: 'person', handle: 'route:/people' },
        { key: 'fixture-calendar', label: 'Calendar', icon: 'calendar', handle: 'route:/calendar' },
    ];
    protected readonly reports: INavItem = { key: 'fixture-reports', label: 'Reports', icon: 'document' };
    protected readonly reportItems: ReadonlyArray<INavItem> = [
        { key: 'fixture-sales', label: 'Sales', handle: 'route:/reports/sales' },
        { key: 'fixture-stock', label: 'Stock', handle: 'route:/reports/stock' },
        { key: 'fixture-costs', label: 'Costs', handle: 'route:/reports/costs' },
    ];
}
