// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { ChatPromptBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/chat';
import { ChipComponent } from '@pixel-brewery/mosaik-elements-angular/components/chip';
import { SearchBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/search-box';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import {
    InputHistoryNavigationDirective,
    InputSuggestionsDirective,
    SubmitOnEnterDirective,
    type IInputHistoryNavigationEvent,
    type InputSuggestionSource,
    type ITextSuggestionMessages,
    type ITextSuggestionOption,
} from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { CITY_SUGGESTIONS } from './CITY_SUGGESTIONS';
import type { IQuickNote } from './IQuickNote';
import { PEOPLE_SUGGESTIONS } from './PEOPLE_SUGGESTIONS';
import { PROMPT_HISTORY } from './PROMPT_HISTORY';
import { SuggestionScenario, type SuggestionScenarioValue } from './SuggestionScenario';

// #endregion

const SLOW_DELAY_IN_MILLISECONDS = 1500;
const FAILURE_DELAY_IN_MILLISECONDS = 400;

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
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        ChatPromptBoxComponent,
        ChipComponent,
        DemoPageComponent,
        DemoSectionComponent,
        InputHistoryNavigationDirective,
        InputSuggestionsDirective,
        SearchBoxComponent,
        SegmentComponent,
        SegmentItemComponent,
        SubmitOnEnterDirective,
        TextBoxComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Input assistance"
            description="Directives that help while typing: whole-field suggestions from an application source, recalling submitted prompts with the arrow keys and submitting a form with Enter."
        >
            <app-demo-section
                heading="1. Suggestions on a text box"
                description="Type a city. The directive waits for the minimum length and the debounce, asks the source and lists the answer grouped by country. Arrow keys move the highlight, Enter or a click selects, Escape closes; the page writes the selection into the field."
            >
                <mosaik-segment appDemoControls aria-label="Source behavior">
                    @for (option of scenarios; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="scenario() === option.value"
                            (checked)="scenario.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Minimum length">
                    @for (length of minimumLengths; track length) {
                        <mosaik-segment-item
                            [label]="'From ' + length + (length === 1 ? ' letter' : ' letters')"
                            [value]="'' + length"
                            [isChecked]="minimumLength() === length"
                            (checked)="minimumLength.set(length)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Debounce">
                    @for (delay of delays; track delay) {
                        <mosaik-segment-item [label]="delay + ' ms'" [value]="'' + delay" [isChecked]="debounce() === delay" (checked)="debounce.set(delay)" />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Attribution"
                    [isChecked]="attributed()"
                    (checked)="attributed.set(true)"
                    (unchecked)="attributed.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Disabled"
                    [isChecked]="cityDisabled()"
                    (checked)="cityDisabled.set(true)"
                    (unchecked)="cityDisabled.set(false)"
                />
                <mosaik-textbox
                    #citySuggestions="ngpInputSuggestions"
                    class="w-full max-w-md"
                    label="City"
                    [placeholder]="'Type at least ' + minimumLength() + (minimumLength() === 1 ? ' letter' : ' letters')"
                    [value]="city()"
                    [disabled]="cityDisabled()"
                    [ngpInputSuggestions]="citySource()"
                    [ngpInputSuggestionMessages]="cityMessages"
                    [ngpInputSuggestionMinimumLength]="minimumLength()"
                    [ngpInputSuggestionDelay]="debounce()"
                    [ngpInputSuggestionAttribution]="attributed() ? 'Sample places, not a real lookup' : null"
                    (input)="onCityInput($event)"
                    (ngpInputSuggestionSelected)="onCitySelected($event)"
                />
                <mosaik-text [text]="citySuggestions.isOpen() ? 'The suggestion list is open.' : 'The suggestion list is closed.'" [readonly]="true" />
                <mosaik-text [text]="citySelection()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Suggestions on a search box"
                description="The same directive on a search box. Members of your team are emphasized; the search starts with the first letter."
            >
                <mosaik-button appDemoControls label="Clear the assignee" appearance="plain" (click)="clearAssignee()" />
                <mosaik-searchbox
                    class="w-full max-w-md"
                    placeholder="Find a person"
                    [value]="assigneeQuery()"
                    [ngpInputSuggestions]="peopleSource"
                    [ngpInputSuggestionMessages]="peopleMessages"
                    [ngpInputSuggestionMinimumLength]="1"
                    [ngpInputSuggestionDelay]="150"
                    (ngpInputSuggestionSelected)="onAssigneeSelected($event)"
                />
                @if (assignee(); as person) {
                    <div class="flex min-w-0 flex-wrap items-center gap-2">
                        <mosaik-text text="Assignee:" [readonly]="true" />
                        <mosaik-chip [label]="person.label" icon="person" appearance="soft" [variant]="person.tone === 'primary' ? 'primary' : 'neutral'" />
                        <mosaik-text [text]="person.description ?? ''" [readonly]="true" />
                    </div>
                } @else {
                    <mosaik-text text="ngpInputSuggestionSelected has not reported a person yet." [readonly]="true" />
                }
            </app-demo-section>

            <app-demo-section
                heading="3. Prompt history"
                description="Submit a few prompts, then press Arrow Up in the empty prompt box to recall older prompts and Arrow Down to go back to newer ones and finally to your draft."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Only when empty"
                    [isChecked]="onlyWhenEmpty()"
                    (checked)="onlyWhenEmpty.set(true)"
                    (unchecked)="onlyWhenEmpty.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Navigation disabled"
                    [isChecked]="historyDisabled()"
                    (checked)="historyDisabled.set(true)"
                    (unchecked)="historyDisabled.set(false)"
                />
                <mosaik-button appDemoControls label="Forget the history" appearance="plain" (click)="history.set([])" />
                <mosaik-chat-prompt-box
                    #historyNavigation="ngpInputHistoryNavigation"
                    class="w-full max-w-xl"
                    placeholder="Ask about the spring release"
                    [ngpInputHistoryNavigation]="history()"
                    [ngpInputHistoryNavigationDisabled]="historyDisabled()"
                    [ngpInputHistoryNavigationOnlyWhenEmpty]="onlyWhenEmpty()"
                    (ngpInputHistoryNavigated)="navigation.set($event)"
                    (promptSubmitted)="onPromptSubmitted($event.value); historyNavigation.reset()"
                />
                <mosaik-text [text]="navigationReport()" [readonly]="true" [wrap]="true" />
                <div class="flex min-w-0 flex-wrap items-center gap-2">
                    <mosaik-text [text]="history().length + ' prompts in the history:'" [readonly]="true" />
                    @for (entry of history(); track $index) {
                        <mosaik-chip [label]="entry" size="small" appearance="soft" />
                    }
                </div>
            </app-demo-section>

            <app-demo-section
                heading="4. Submit on Enter"
                description="Enter in the title or the notes submits the form; Shift+Enter still starts a new line in the notes. The reference field has no directive, so Enter there does not submit."
            >
                <form class="flex w-full max-w-md min-w-0 flex-col gap-3" (submit)="onQuickNoteSubmit($event)">
                    <mosaik-textbox ngpSubmitOnEnter label="Title" [value]="noteTitle()" (input)="noteTitle.set(readValue($event))" />
                    <mosaik-textbox
                        ngpSubmitOnEnter
                        label="Notes"
                        [multiline]="true"
                        [multilineRows]="3"
                        [value]="noteText()"
                        (input)="noteText.set(readValue($event))"
                    />
                    <mosaik-textbox label="Reference (without the directive)" [value]="noteReference()" (input)="noteReference.set(readValue($event))" />
                    <div class="flex min-w-0 items-center gap-3">
                        <mosaik-button type="submit" label="Add note" appearance="solid" variant="primary" />
                    </div>
                </form>
                <mosaik-text [text]="submitReport()" [readonly]="true" [wrap]="true" />
                @for (note of notes(); track note.id) {
                    <mosaik-text [text]="noteLine(note)" [wrap]="true" />
                }
            </app-demo-section>
        </app-demo-page>
    `,
})
export class InputAssistancePageComponent {
    // #region Fields

    private readonly _submitCount = signal(0);
    private readonly _lastSubmitIgnored = signal(false);

    // #endregion

    // #region Properties

    /**
     * The selectable answers of the city source.
     */
    protected readonly scenarios: ReadonlyArray<{ readonly value: SuggestionScenarioValue; readonly label: string }> = [
        { value: SuggestionScenario.Answers, label: 'Answers' },
        { value: SuggestionScenario.Slow, label: 'Slow' },
        { value: SuggestionScenario.Empty, label: 'No results' },
        { value: SuggestionScenario.Fails, label: 'Fails' },
    ];

    /**
     * The selectable minimum query lengths.
     */
    protected readonly minimumLengths: ReadonlyArray<number> = [1, 2, 3];

    /**
     * The selectable debounce delays in milliseconds.
     */
    protected readonly delays: ReadonlyArray<number> = [0, 300, 800];

    /**
     * How the city source answers.
     */
    protected readonly scenario = signal<SuggestionScenarioValue>(SuggestionScenario.Answers);

    /**
     * The minimum query length of the city suggestions.
     */
    protected readonly minimumLength = signal(2);

    /**
     * The debounce of the city suggestions in milliseconds.
     */
    protected readonly debounce = signal(300);

    /**
     * Whether the city suggestions show an attribution.
     */
    protected readonly attributed = signal(true);

    /**
     * Whether the city text box is disabled.
     */
    protected readonly cityDisabled = signal(false);

    /**
     * The text of the city text box.
     */
    protected readonly city = signal('');

    /**
     * The city selected last.
     */
    protected readonly selectedCity = signal<ITextSuggestionOption | undefined>(undefined);

    /**
     * The labels of the city suggestion list.
     */
    protected readonly cityMessages: ITextSuggestionMessages = {
        label: 'City suggestions',
        loading: 'Looking up cities…',
        empty: 'No city matches.',
        error: 'The lookup failed. Keep typing to try again.',
    };

    /**
     * The city source; a new behavior is a new source and asks again.
     */
    protected readonly citySource = computed(() => createSource(CITY_SUGGESTIONS, this.scenario()));

    /**
     * Describes the city selected last.
     */
    protected readonly citySelection = computed(() => {
        const city = this.selectedCity();
        return city
            ? `ngpInputSuggestionSelected reported "${city.label}" (${city.group?.label ?? 'no country'}).`
            : 'ngpInputSuggestionSelected has not reported a city yet.';
    });

    /**
     * The people source of the search box.
     */
    protected readonly peopleSource = createSource(PEOPLE_SUGGESTIONS, SuggestionScenario.Answers);

    /**
     * The labels of the people suggestion list.
     */
    protected readonly peopleMessages: ITextSuggestionMessages = {
        label: 'People',
        loading: 'Searching people…',
        empty: 'Nobody matches.',
        error: 'The people search failed.',
    };

    /**
     * The text written into the search box.
     */
    protected readonly assigneeQuery = signal('');

    /**
     * The person selected last.
     */
    protected readonly assignee = signal<ITextSuggestionOption | undefined>(undefined);

    /**
     * The submitted prompts, oldest first.
     */
    protected readonly history = signal<ReadonlyArray<string>>(PROMPT_HISTORY);

    /**
     * Whether a history session may start only in an empty prompt box.
     */
    protected readonly onlyWhenEmpty = signal(true);

    /**
     * Whether history navigation is disabled.
     */
    protected readonly historyDisabled = signal(false);

    /**
     * The navigation the directive reported last.
     */
    protected readonly navigation = signal<IInputHistoryNavigationEvent | undefined>(undefined);

    /**
     * Describes the navigation the directive reported last.
     */
    protected readonly navigationReport = computed(() => {
        const event = this.navigation();
        if (!event) {
            return 'ngpInputHistoryNavigated has not reported a navigation yet.';
        }
        return event.historyIndex === null
            ? `ngpInputHistoryNavigated reported "${event.direction}": your draft is back.`
            : `ngpInputHistoryNavigated reported "${event.direction}": entry ${event.historyIndex + 1} of ${this.history().length}.`;
    });

    /**
     * The title of the quick note.
     */
    protected readonly noteTitle = signal('');

    /**
     * The text of the quick note.
     */
    protected readonly noteText = signal('');

    /**
     * The reference of the quick note.
     */
    protected readonly noteReference = signal('');

    /**
     * The notes added through the form, newest first.
     */
    protected readonly notes = signal<ReadonlyArray<IQuickNote>>([]);

    /**
     * Describes the submissions of the quick note form.
     */
    protected readonly submitReport = computed(() => {
        const count = this._submitCount();
        if (count === 0) {
            return 'The form has not been submitted yet.';
        }
        const suffix = this._lastSubmitIgnored() ? ' The last one had no title, so the page added no note.' : '';
        return `The form was submitted ${count} ${count === 1 ? 'time' : 'times'}.${suffix}`;
    });

    // #endregion

    // #region Methods

    /**
     * Takes over the text typed into the city text box.
     */
    protected onCityInput(event: Event): void {
        this.city.set(this.readValue(event));
    }

    /**
     * Writes the selected city into the text box.
     */
    protected onCitySelected(option: ITextSuggestionOption): void {
        this.selectedCity.set(option);
        this.city.set(option.label);
    }

    /**
     * Writes the selected person into the search box.
     */
    protected onAssigneeSelected(option: ITextSuggestionOption): void {
        this.assignee.set(option);
        this.assigneeQuery.set(option.label);
    }

    /**
     * Removes the assignee and empties the search box.
     */
    protected clearAssignee(): void {
        this.assignee.set(undefined);
        this.assigneeQuery.set('');
    }

    /**
     * Adds a submitted prompt to the history.
     */
    protected onPromptSubmitted(value: string): void {
        const prompt = value.trim();
        if (prompt) {
            this.history.update((entries) => [...entries, prompt]);
        }
    }

    /**
     * Adds the quick note when the form is submitted.
     */
    protected onQuickNoteSubmit(event: Event): void {
        event.preventDefault();
        this._submitCount.update((count) => count + 1);
        const title = this.noteTitle().trim();
        this._lastSubmitIgnored.set(!title);
        if (!title) {
            return;
        }
        this.notes.update((notes) => [{ id: this._submitCount(), title, text: this.noteText().trim(), reference: this.noteReference().trim() }, ...notes]);
        this.noteTitle.set('');
        this.noteText.set('');
        this.noteReference.set('');
    }

    /**
     * Describes one added note.
     */
    protected noteLine(note: IQuickNote): string {
        const reference = note.reference ? ` [${note.reference}]` : '';
        const text = note.text ? `: ${note.text}` : '';
        return `${note.title}${reference}${text}`;
    }

    /**
     * Reads the current text of the element an input event came from.
     */
    protected readValue(event: Event): string {
        const value = (event.target as { value?: unknown } | null)?.value;
        return typeof value === 'string' ? value : '';
    }

    // #endregion
}

/**
 * Creates a sample suggestion source over the given options that answers as the scenario says.
 */
function createSource(options: ReadonlyArray<ITextSuggestionOption>, scenario: SuggestionScenarioValue): InputSuggestionSource {
    switch (scenario) {
        case SuggestionScenario.Empty:
            return () => [];
        case SuggestionScenario.Fails:
            return (_query, signal) =>
                wait(FAILURE_DELAY_IN_MILLISECONDS, signal).then(() => {
                    throw new Error('The sample source is unavailable.');
                });
        case SuggestionScenario.Slow:
            return (query, signal) => wait(SLOW_DELAY_IN_MILLISECONDS, signal).then(() => filterOptions(options, query));
        default:
            return (query) => filterOptions(options, query);
    }
}

/**
 * Keeps the options whose label or description contains the query.
 */
function filterOptions(options: ReadonlyArray<ITextSuggestionOption>, query: string): ReadonlyArray<ITextSuggestionOption> {
    const needle = query.toLocaleLowerCase();
    return options.filter((option) => option.label.toLocaleLowerCase().includes(needle) || option.description?.toLocaleLowerCase().includes(needle));
}

/**
 * Resolves after the delay, or rejects as soon as the request is aborted.
 */
function wait(delayInMilliseconds: number, signal: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, delayInMilliseconds);
        signal.addEventListener(
            'abort',
            () => {
                clearTimeout(timeout);
                reject(new Error('The request was replaced.'));
            },
            { once: true },
        );
    });
}
