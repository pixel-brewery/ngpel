// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ValueMagnitudeDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { GroupedNumberPipe } from './GroupedNumberPipe';
import { ValueMagnitudePageViewPresenter } from './ValueMagnitudePageViewPresenter';

// #endregion

/**
 * The `ngpValueMagnitude` directive, one section per use case:
 *
 * - key figures whose text size follows the magnitude of their value;
 * - a value to change step by step.
 */
@Component({
    selector: 'app-value-magnitude-page',
    templateUrl: './ValueMagnitudePageView.html',
    styleUrl: './ValueMagnitudePageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [ButtonComponent, CommandDirective, DemoPageComponent, DemoSectionComponent, GroupedNumberPipe, TextComponent, ValueMagnitudeDirective],
    providers: [provideViewPresenter(ValueMagnitudePageViewPresenter)],
})
export class ValueMagnitudePageView extends View<ValueMagnitudePageViewPresenter> {}
