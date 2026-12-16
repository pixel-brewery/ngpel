// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { MarkdownComponent, PaperSurfaceComponent, ValueMagnitudeDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { GroupedNumberPipe } from './GroupedNumberPipe';
import { SurfacesPageViewPresenter } from './SurfacesPageViewPresenter';

// #endregion

/**
 * `ngp-paper-surface` and the `ngpValueMagnitude` directive, one section per use case:
 *
 * - the paper surface with short and long content in containers of different widths, with the default and a custom
 *   accessible label;
 * - key figures whose text size follows the magnitude of their value, and a value to change step by step;
 * - both together: a report on paper with sized figures.
 */
@Component({
    selector: 'app-surfaces-page',
    templateUrl: './SurfacesPageView.html',
    styleUrl: './SurfacesPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        GroupedNumberPipe,
        MarkdownComponent,
        PaperSurfaceComponent,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
        ValueMagnitudeDirective,
    ],
    providers: [provideViewPresenter(SurfacesPageViewPresenter)],
})
export class SurfacesPageView extends View<SurfacesPageViewPresenter> {}
