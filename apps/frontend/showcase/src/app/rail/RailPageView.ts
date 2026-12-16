// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DrawerService } from '@pixel-brewery/mosaik-elements-angular/cdk/overlays';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { RailActionComponent, RailActionsComponent, RailComponent, RailContentDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { RailContentRequestDirective } from './RailContentRequestDirective';
import { RailDrawerOpener } from './RailDrawerOpener';
import { RailPageViewPresenter } from './RailPageViewPresenter';

// #endregion

/**
 * `ngp-rail` with its actions and independently declared content, one section per use case:
 *
 * - a docked rail beside a document: every action state, the action without a target, content that disappears while
 *   it is shown and the sheet presentation;
 * - a rail in the rail column of a drawer, using the adaptive drawer layout.
 */
@Component({
    selector: 'app-rail-page',
    templateUrl: './RailPageView.html',
    styleUrl: './RailPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        RailActionComponent,
        RailActionsComponent,
        RailComponent,
        RailContentDirective,
        RailContentRequestDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [DrawerService, RailDrawerOpener, provideViewPresenter(RailPageViewPresenter)],
})
export class RailPageView extends View<RailPageViewPresenter> {}
