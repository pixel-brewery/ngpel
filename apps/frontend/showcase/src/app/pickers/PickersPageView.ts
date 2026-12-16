// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { ListComponent, ListItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/list';
import { SelectComponent, SelectItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/select';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { PickerLoadingSkeletonComponent, UserSelectDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { PickersPageViewPresenter } from './PickersPageViewPresenter';
import { UserSelectReportPipe } from './UserSelectReportPipe';

// #endregion

/**
 * The picker building blocks, one section per use case:
 *
 * - a project picker with `ngp-picker-loading-skeleton` while it loads;
 * - `ngpUserSelect` on two selects, one with and one without an initial value, next to changes made by code.
 */
@Component({
    selector: 'app-pickers-page',
    templateUrl: './PickersPageView.html',
    styleUrl: './PickersPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        EmptyStateComponent,
        ListComponent,
        ListItemComponent,
        PickerLoadingSkeletonComponent,
        SelectComponent,
        SelectItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        UserSelectDirective,
        UserSelectReportPipe,
    ],
    providers: [provideViewPresenter(PickersPageViewPresenter)],
})
export class PickersPageView extends View<PickersPageViewPresenter> {}
