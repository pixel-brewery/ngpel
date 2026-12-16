// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { SavedFilterOverlay } from './SavedFilterOverlay';
import { SavedFiltersPageViewPresenter } from './SavedFiltersPageViewPresenter';
import { SavedFilterSummaryPipe } from './SavedFilterSummaryPipe';

// #endregion

/**
 * `ngp-saved-filter-drawer` opened on its own, the way the filter bar opens it:
 *
 * - naming and reviewing a filter in a drawer or a dialog, for standard values, nested advanced rules and no values,
 *   with the result the overlay closes with.
 */
@Component({
    selector: 'app-saved-filters-page',
    templateUrl: './SavedFiltersPageView.html',
    styleUrl: './SavedFiltersPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        SavedFilterSummaryPipe,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
    ],
    providers: [SavedFilterOverlay, provideViewPresenter(SavedFiltersPageViewPresenter)],
})
export class SavedFiltersPageView extends View<SavedFiltersPageViewPresenter> {}
