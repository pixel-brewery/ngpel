// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ColorSwatchComponent } from '@pixel-brewery/mosaik-elements-angular/components/color-swatch';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { ColorPickerButtonComponent, ColorSelectorComponent, EyeDropperDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { ColorSelectorPageViewPresenter } from './ColorSelectorPageViewPresenter';

// #endregion

/**
 * The color building blocks, one section per use case:
 *
 * - `ngp-color-selector` with its palettes, the eye dropper action and the disabled and read-only states;
 * - the selector bound to a Signal Forms field;
 * - `ngp-color-picker-button` with both trigger spectra;
 * - `ngpEyeDropper` on a plain button with every outcome it reports.
 */
@Component({
    selector: 'app-color-selector-page',
    templateUrl: './ColorSelectorPageView.html',
    styleUrl: './ColorSelectorPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        ColorPickerButtonComponent,
        ColorSelectorComponent,
        ColorSwatchComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        EyeDropperDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(ColorSelectorPageViewPresenter)],
})
export class ColorSelectorPageView extends View<ColorSelectorPageViewPresenter> {}
