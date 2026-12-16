// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    ContentAnchorDirective,
    ContentFragmentLinkDirective,
    ContentIndicatorNavigationComponent,
    ContentNavigationContext,
    ContentTableOfContentsComponent,
} from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { ArticleSectionLabelPipe } from './ArticleSectionLabelPipe';
import { ContentNavigationPageViewPresenter } from './ContentNavigationPageViewPresenter';

// #endregion

/**
 * In-page content navigation over one sample article, one section per use case:
 *
 * - the headings registered with `ngpContentAnchor`, outlined by `ngp-content-table-of-contents` and
 *   `ngp-content-indicator-navigation`, both following the scroll position;
 * - route-preserving `ngpContentFragmentLink` links and the shared `ContentNavigationContext` driven by the page.
 */
@Component({
    selector: 'app-content-navigation-page',
    templateUrl: './ContentNavigationPageView.html',
    styleUrl: './ContentNavigationPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ArticleSectionLabelPipe,
        ButtonComponent,
        CardComponent,
        CommandDirective,
        ContentAnchorDirective,
        ContentFragmentLinkDirective,
        ContentIndicatorNavigationComponent,
        ContentTableOfContentsComponent,
        DemoPageComponent,
        DemoSectionComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        TypographyDirective,
    ],
    providers: [ContentNavigationContext, provideViewPresenter(ContentNavigationPageViewPresenter)],
})
export class ContentNavigationPageView extends View<ContentNavigationPageViewPresenter> {}
