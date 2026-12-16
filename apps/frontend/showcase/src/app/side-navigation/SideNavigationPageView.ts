// #region Imports

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NAV_HANDLE_HANDLER, NavigationHandleDispatcher, NavigationManager, type INavHandleHandler } from '@pixel-brewery/mosaik-elements-angular/cdk/routing';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    CollapsibleNavigationPanelComponent,
    NavigationCollapseToggleComponent,
    NavigationComponent,
    NavigationMenuComponent,
    NavigationMenuGroupComponent,
    NavigationMenuItemComponent,
} from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { SideNavigationCommandLog } from './SideNavigationCommandLog';
import { SideNavigationPageViewPresenter } from './SideNavigationPageViewPresenter';

// #endregion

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
    templateUrl: './SideNavigationPageView.html',
    styleUrl: './SideNavigationPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CollapsibleNavigationPanelComponent,
        CommandDirective,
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
        provideViewPresenter(SideNavigationPageViewPresenter),
    ],
})
export class SideNavigationPageView extends View<SideNavigationPageViewPresenter> {}
