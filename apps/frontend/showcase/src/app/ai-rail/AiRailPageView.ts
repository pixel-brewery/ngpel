// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    AiRailActionComponent,
    AiRailChoiceComponent,
    AiRailComponent,
    RailActionsComponent,
    RailComponent,
    RailContentDirective,
} from '@pixel-brewery/ngpel-ui';
import { provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { AiRailPageViewPresenter } from './AiRailPageViewPresenter';

// #endregion

/**
 * `ngp-ai-rail` with its declarative `ngp-ai-rail-choice` entries and `ngp-ai-rail-action`, one section per use case:
 *
 * - the three choice types (action, prompt, configuration) and every result state: complete, outdated, fallback,
 *   partial and empty, while a simulated operation answers;
 * - the compact action that opens the AI rail inside a `ngp-rail`, while loading, disabled and in the floating sheet.
 */
@Component({
    selector: 'app-ai-rail-page',
    templateUrl: './AiRailPageView.html',
    styleUrl: './AiRailPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        AiRailActionComponent,
        AiRailChoiceComponent,
        AiRailComponent,
        CardComponent,
        ChipComponent,
        DemoPageComponent,
        DemoSectionComponent,
        RailActionsComponent,
        RailComponent,
        RailContentDirective,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(AiRailPageViewPresenter)],
})
export class AiRailPageView extends View<AiRailPageViewPresenter> {}
