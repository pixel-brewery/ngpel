// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { CollectionListComponent, CollectionListEmptyDirective, CollectionListItemDirective } from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { CollectionListPageViewPresenter } from './CollectionListPageViewPresenter';
import { ProjectStatusVariantPipe } from './ProjectStatusVariantPipe';

// #endregion

/**
 * `ngp-collection-list` with its row and empty templates, one section per use case:
 *
 * - the rows the list manages and the rows the template renders itself, in the full and the compact presentation, while
 *   loading and when the collection is empty;
 * - the header menus and the option the person activated.
 */
@Component({
    selector: 'app-collection-list-page',
    templateUrl: './CollectionListPageView.html',
    styleUrl: './CollectionListPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ChipComponent,
        CollectionListComponent,
        CollectionListEmptyDirective,
        CollectionListItemDirective,
        DemoPageComponent,
        DemoSectionComponent,
        EmptyStateComponent,
        ProjectStatusVariantPipe,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(CollectionListPageViewPresenter)],
})
export class CollectionListPageView extends View<CollectionListPageViewPresenter> {}
