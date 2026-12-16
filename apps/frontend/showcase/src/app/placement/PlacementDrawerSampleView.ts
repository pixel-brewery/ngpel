// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DrawerContentDirective, DrawerFooterDirective, DrawerHeaderDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { DrawerHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/drawer';
import { PortalComponent } from '@pixel-brewery/mosaik-elements-angular/components/portal';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { DrawerExteriorPlacementDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { PlacementDrawerSampleViewPresenter } from './PlacementDrawerSampleViewPresenter';

// #endregion

/**
 * The drawer the placement page opens: a document in the drawer and its preview outside the drawer, on the backdrop
 * beside the drawer's leading edge.
 */
@Component({
    selector: 'app-placement-drawer-sample',
    templateUrl: './PlacementDrawerSampleView.html',
    styleUrl: './PlacementDrawerSampleView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CommandDirective,
        DrawerContentDirective,
        DrawerExteriorPlacementDirective,
        DrawerFooterDirective,
        DrawerHeaderComponent,
        DrawerHeaderDirective,
        PortalComponent,
        TextComponent,
    ],
    providers: [provideViewPresenter(PlacementDrawerSampleViewPresenter)],
})
export class PlacementDrawerSampleView extends View<PlacementDrawerSampleViewPresenter> {}
