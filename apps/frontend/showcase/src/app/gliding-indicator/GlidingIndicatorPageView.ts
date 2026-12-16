// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/box';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { GlidingIndicatorDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { GlidingIndicatorPageViewPresenter } from './GlidingIndicatorPageViewPresenter';

// #endregion

/**
 * `ngpGlidingIndicator` on three item groups, each sharing one indicator that glides to the active item:
 *
 * - segment-like buttons in a row, with labels that change their width and a cleared selection;
 * - a vertical navigation list moved by the Previous and Next controls, in two spacings;
 * - a wrapping grid of months, where the indicator moves on both axes and follows a changed column count.
 */
@Component({
    selector: 'app-gliding-indicator-page',
    templateUrl: './GlidingIndicatorPageView.html',
    styleUrl: './GlidingIndicatorPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        BoxComponent,
        ButtonComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        GlidingIndicatorDirective,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(GlidingIndicatorPageViewPresenter)],
})
export class GlidingIndicatorPageView extends View<GlidingIndicatorPageViewPresenter> {}
