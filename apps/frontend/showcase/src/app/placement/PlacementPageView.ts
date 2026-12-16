// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DrawerService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { FloatingHostComponent, ViewportClearanceDirective, ViewportClearanceService } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { PlacementDrawerOpener } from './PlacementDrawerOpener';
import { PlacementPageViewPresenter } from './PlacementPageViewPresenter';

// #endregion

/**
 * Surfaces that float above the page and keep their place, one section per building block:
 *
 * - `ngp-floating-host`, a panel that can be dragged by its header and resized from its corner;
 * - `ngpViewportClearance`, which reserves the space of a side panel or a dock so a floating surface keeps clear of it;
 * - `ngpDrawerExteriorPlacement`, which places drawer content outside the drawer beside its leading edge.
 */
@Component({
    selector: 'app-placement-page',
    templateUrl: './PlacementPageView.html',
    styleUrl: './PlacementPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        FloatingHostComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        ViewportClearanceDirective,
    ],
    providers: [DrawerService, ViewportClearanceService, PlacementDrawerOpener, provideViewPresenter(PlacementPageViewPresenter)],
})
export class PlacementPageView extends View<PlacementPageViewPresenter> {}
