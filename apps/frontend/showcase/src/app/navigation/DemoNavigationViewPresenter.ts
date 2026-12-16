// #region Imports

import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import type { INavItem } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import { ViewPresenter } from '@pixel-brewery/presenter-angular';
import { demoNavigationOf } from './demoNavigationOf';
import type { IDemoNavigationGroup } from './IDemoNavigationGroup';

// #endregion

/**
 * The pages of the showcase in route order, grouped by the navigation group each route declares.
 */
@Injectable()
export class DemoNavigationViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _groups: ReadonlyArray<IDemoNavigationGroup> = groupNavigation(inject(Router));

    // #endregion

    // #region Properties

    /**
     * The pages of the showcase in route order, grouped by their navigation group.
     */
    public get groups(): ReadonlyArray<IDemoNavigationGroup> {
        return this._groups;
    }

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
