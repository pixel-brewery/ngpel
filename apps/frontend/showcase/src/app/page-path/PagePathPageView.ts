// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { DividerComponent } from '@pixel-brewery/mosaik-elements-angular/components/divider';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-button';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { AnimationPlayer } from '@pixel-brewery/mosaik-elements-foundation/animations';
import { PagePathComponent, PagePathOutletComponent, PagePathRegistry, PageToolbarComponent } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { PagePathPageViewPresenter } from './PagePathPageViewPresenter';

// #endregion

/**
 * The page path and the page toolbar, one section per use case:
 *
 * - `ngp-page-path` declaring the path of a page and `ngp-page-path-outlet` rendering it as a breadcrumb or as a
 *   compact parent and title, including a nested declaration that replaces the path while it is mounted;
 * - the outlet in its header layout;
 * - `ngp-page-toolbar` with start and end actions that move into an overflow menu in its compact layout.
 */
@Component({
    selector: 'app-page-path-page',
    templateUrl: './PagePathPageView.html',
    styleUrl: './PagePathPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        DividerComponent,
        PagePathComponent,
        PagePathOutletComponent,
        PageToolbarComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleButtonComponent,
        ToggleSwitchComponent,
    ],
    providers: [PagePathRegistry, { provide: AnimationPlayer, useFactory: () => new AnimationPlayer() }, provideViewPresenter(PagePathPageViewPresenter)],
})
export class PagePathPageView extends View<PagePathPageViewPresenter> {}
