// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { CommandsPageViewPresenter } from './CommandsPageViewPresenter';
import { ContainerClicksDirective } from './ContainerClicksDirective';
import { ShiftKeyOfEventDirective } from './ShiftKeyOfEventDirective';

// #endregion

/**
 * Commands of `@pixel-brewery/presenter-angular` bound to Mosaik buttons through `[presenterCommand]`, one section per
 * command kind:
 *
 * - synchronous commands that always run or are gated by `canExecute`, combined with an own `[disabled]` binding;
 * - fire-and-forget asynchronous commands that take time, succeed or fail, with their busy state and a loading ref;
 * - a result-capturing command with its result, its error and `onAsyncAwaitResult`;
 * - one element answering several events, fixed and event-derived parameters, default and propagation handling;
 * - a composite command over registered child commands.
 *
 * Every execution is written to the log at the end of the page.
 */
@Component({
    selector: 'app-commands-page',
    templateUrl: './CommandsPageView.html',
    styleUrl: './CommandsPageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        CardComponent,
        ChipComponent,
        CommandDirective,
        ContainerClicksDirective,
        DemoPageComponent,
        DemoSectionComponent,
        EmptyStateComponent,
        ShiftKeyOfEventDirective,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(CommandsPageViewPresenter)],
})
export class CommandsPageView extends View<CommandsPageViewPresenter> {}
