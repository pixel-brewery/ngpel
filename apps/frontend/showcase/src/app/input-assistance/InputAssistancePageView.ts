// #region Imports

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ChatPromptBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/chat';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { SearchBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/search-box';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { InputHistoryNavigationDirective, InputSuggestionsDirective, SubmitOnEnterDirective } from '@pixel-brewery/ngpel-ui';
import { CommandDirective, provideViewPresenter, View } from '@pixel-brewery/presenter-angular';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { HostValueDirective } from '../shared/HostValueDirective';
import { InputAssistancePageViewPresenter } from './InputAssistancePageViewPresenter';
import { QuickNoteLinePipe } from './QuickNoteLinePipe';

// #endregion

/**
 * The input assistance directives, one section per use case:
 *
 * - `ngpInputSuggestions` on a text box, with every answer of its source, its minimum length, debounce and attribution;
 * - `ngpInputSuggestions` on a search box with grouped and emphasized results;
 * - `ngpInputHistoryNavigation` on a chat prompt box;
 * - `ngpSubmitOnEnter` on single-line and multi-line text boxes of a form.
 */
@Component({
    selector: 'app-input-assistance-page',
    templateUrl: './InputAssistancePageView.html',
    styleUrl: './InputAssistancePageView.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        ChatPromptBoxComponent,
        ChipComponent,
        CommandDirective,
        DemoPageComponent,
        DemoSectionComponent,
        HostValueDirective,
        InputHistoryNavigationDirective,
        InputSuggestionsDirective,
        QuickNoteLinePipe,
        SearchBoxComponent,
        SegmentComponent,
        SegmentItemComponent,
        SubmitOnEnterDirective,
        TextBoxComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    providers: [provideViewPresenter(InputAssistancePageViewPresenter)],
})
export class InputAssistancePageView extends View<InputAssistancePageViewPresenter> {}
