// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { DropDownButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/drop-down-button';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { MenuComponent, MenuItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/menu';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { CloseDescendantMenusDirective, StopEventPropagationDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { CloseMenusOnChangeDirective } from './CloseMenusOnChangeDirective';
import { MenusAndEventsPageViewPresenter } from './MenusAndEventsPageViewPresenter';
import { RowEventsDirective } from './RowEventsDirective';

// #endregion

/**
 * `ngpStopEventPropagation` and `ngpCloseDescendantMenus`, each next to the same markup without the directive:
 *
 * - a delete button inside a row that listens to pointer, mouse and keyboard events, with a log of what reached the row;
 * - rows with contextual menus whose primary action runs while a menu is still open.
 */
@Component({
    selector: 'app-menus-and-events-page',
    templateUrl: './MenusAndEventsPageView.html',
    styleUrl: './MenusAndEventsPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CloseDescendantMenusDirective,
        CloseMenusOnChangeDirective,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        DropDownButtonComponent,
        EmptyStateComponent,
        MenuComponent,
        MenuItemComponent,
        RowEventsDirective,
        SegmentComponent,
        SegmentItemComponent,
        StopEventPropagationDirective,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(MenusAndEventsPageViewPresenter)],
})
export class MenusAndEventsPageView extends View<MenusAndEventsPageViewPresenter> {}
