// #region Imports

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MenuComponent, MenuItemComponent, MenuItemGroupComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import type { INavItem } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import { NavDirective } from '@pixel-brewery/ngpel-ui';
import { demoNavigationOf } from './demoNavigationOf';

// #endregion

interface IDemoNavigationGroup {
    readonly header: string;
    readonly links: ReadonlyArray<INavItem>;
}

/**
 * Reaches every page of the showcase, grouped as the routes declare it.
 */
@Component({
    selector: 'app-demo-navigation',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [MenuComponent, MenuItemComponent, MenuItemGroupComponent, NavDirective],
    styles: ':host { display: block; padding: var(--mosaik-layout-space); }',
    template: `
        <mosaik-menu label="Demos">
            @for (group of groups; track group.header) {
                <mosaik-menu-item-group [header]="group.header">
                    @for (link of group.links; track link.key) {
                        <mosaik-menu-item [ngpNav]="link" [label]="link.label" [icon]="link.icon ?? ''" />
                    }
                </mosaik-menu-item-group>
            }
        </mosaik-menu>
    `,
})
export class DemoNavigationComponent {
    // #region Properties

    /**
     * The pages of the showcase in route order, grouped by their navigation group.
     */
    protected readonly groups: ReadonlyArray<IDemoNavigationGroup> = groupNavigation(inject(Router));

    // #endregion
}

function groupNavigation(router: Router): ReadonlyArray<IDemoNavigationGroup> {
    const groups = new Map<string, Array<INavItem>>();
    for (const item of demoNavigationOf(router.config)) {
        const links = groups.get(item.group) ?? [];
        links.push({ key: item.path, label: item.label, icon: item.icon, handle: `route:${item.path}` });
        groups.set(item.group, links);
    }
    return Array.from(groups, ([header, links]) => ({ header, links }));
}
