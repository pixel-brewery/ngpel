// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MenuComponent, MenuItemComponent, MenuItemGroupComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { NavDirective } from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoNavigationViewPresenter } from './DemoNavigationViewPresenter';

// #endregion

/**
 * Reaches every page of the showcase, grouped as the routes declare it.
 */
@Component({
    selector: 'app-demo-navigation',
    templateUrl: './DemoNavigationView.html',
    styleUrl: './DemoNavigationView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [MenuComponent, MenuItemComponent, MenuItemGroupComponent, NavDirective],
    providers: [provideViewPresenter(DemoNavigationViewPresenter)],
})
export class DemoNavigationView extends View<DemoNavigationViewPresenter> {}
