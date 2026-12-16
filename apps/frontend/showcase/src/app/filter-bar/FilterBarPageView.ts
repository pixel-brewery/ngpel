// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CodeEditorComponent } from '@pixel-brewery/mosaik-elements-angular/components/code-editor';
import { FilterBarComponent } from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { FilterBarPageViewPresenter } from './FilterBarPageViewPresenter';
import { FilterValuesJsonPipe } from './FilterValuesJsonPipe';

// #endregion

/**
 * `ngp-filter-bar` with one filter of every type, one section per use case:
 *
 * - the standard fields and the expert rule builder, with the value the bar emits;
 * - a bar restricted to the standard fields.
 */
@Component({
    selector: 'app-filter-bar-page',
    templateUrl: './FilterBarPageView.html',
    styleUrl: './FilterBarPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [CodeEditorComponent, DemoPageComponent, DemoSectionComponent, FilterBarComponent, FilterValuesJsonPipe],
    providers: [provideViewPresenter(FilterBarPageViewPresenter)],
})
export class FilterBarPageView extends View<FilterBarPageViewPresenter> {}
