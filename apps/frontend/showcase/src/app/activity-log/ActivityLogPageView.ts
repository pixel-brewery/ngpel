// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AvatarComponent } from '@pixel-brewery/mosaik-elements-angular/components/avatar';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { ActivityLogComponent, ActivityLogEntryDirective, InitialsPipe } from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { ActivityLogPageViewPresenter } from './ActivityLogPageViewPresenter';

// #endregion

/**
 * `ngp-activity-log` with its entry template and controller, one section per use case:
 *
 * - every load state, driven by a simulated data source behind `createActivityLogController`;
 * - the detailed and the compact presentation, the marker for changes not seen yet, a render filter and the read
 *   position the log reports.
 */
@Component({
    selector: 'app-activity-log-page',
    templateUrl: './ActivityLogPageView.html',
    styleUrl: './ActivityLogPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ActivityLogComponent,
        ActivityLogEntryDirective,
        AvatarComponent,
        DemoPageComponent,
        DemoSectionComponent,
        InitialsPipe,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(ActivityLogPageViewPresenter)],
})
export class ActivityLogPageView extends View<ActivityLogPageViewPresenter> {}
