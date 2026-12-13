// #region Imports

import type { INavItem } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';

// #endregion

/**
 * One labelled group of the sample application navigation.
 */
export interface ISideNavigationGroup {
    /**
     * The stable key of the group, also used as its test identifier.
     */
    readonly key: string;

    /**
     * The visible group heading.
     */
    readonly label: string;

    /**
     * The entries of the group in display order.
     */
    readonly items: ReadonlyArray<INavItem>;
}
