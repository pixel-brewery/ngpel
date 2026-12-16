// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { ExpandableMultilineDirective, MatchWidthDirective, MultilineExpansionBoundaryDirective } from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { MultilinePageViewPresenter } from './MultilinePageViewPresenter';
import { WidthSourcePipe } from './WidthSourcePipe';

// #endregion

/**
 * The multi-line and layout directives, one section per use case:
 *
 * - `ngpExpandableMultiline` fields inside an `ngpMultilineExpansionBoundary`;
 * - the same field without a boundary;
 * - `ngpMatchWidth` balancing a toolbar around centered content, with every supported source shape.
 */
@Component({
    selector: 'app-multiline-page',
    templateUrl: './MultilinePageView.html',
    styleUrl: './MultilinePageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        DemoPageComponent,
        DemoSectionComponent,
        ExpandableMultilineDirective,
        MatchWidthDirective,
        MultilineExpansionBoundaryDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextBoxComponent,
        TextComponent,
        ToggleSwitchComponent,
        WidthSourcePipe,
    ],
    providers: [provideViewPresenter(MultilinePageViewPresenter)],
})
export class MultilinePageView extends View<MultilinePageViewPresenter> {}
