// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { DrawerHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/drawer';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { DrawerContentDirective, DrawerFooterDirective, DrawerHeaderDirective, DrawerRailDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { RailActionComponent, RailActionsComponent, RailComponent, RailContentDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { RailDrawerSampleViewPresenter } from './RailDrawerSampleViewPresenter';

// #endregion

/**
 * The drawer the rail page opens: a ticket with a rail of related panels in the drawer's rail column. The rail uses its
 * adaptive drawer layout, so an opened panel widens the drawer and, below the medium breakpoint, the actions float.
 */
@Component({
    selector: 'app-rail-drawer-sample',
    templateUrl: './RailDrawerSampleView.html',
    styleUrl: './RailDrawerSampleView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CommandDirective,
        DrawerContentDirective,
        DrawerFooterDirective,
        DrawerHeaderComponent,
        DrawerHeaderDirective,
        DrawerRailDirective,
        RailActionComponent,
        RailActionsComponent,
        RailComponent,
        RailContentDirective,
        TextComponent,
    ],
    providers: [provideViewPresenter(RailDrawerSampleViewPresenter)],
})
export class RailDrawerSampleView extends View<RailDrawerSampleViewPresenter> {}
