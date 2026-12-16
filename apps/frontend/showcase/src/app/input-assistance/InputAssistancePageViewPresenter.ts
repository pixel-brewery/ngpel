// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import type { IInputHistoryNavigationEvent, InputSuggestionSource, ITextSuggestionMessages, ITextSuggestionOption } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { CITY_SUGGESTIONS } from './CITY_SUGGESTIONS';
import { createSuggestionSource } from './createSuggestionSource';
import type { IQuickNote } from './IQuickNote';
import { PEOPLE_SUGGESTIONS } from './PEOPLE_SUGGESTIONS';
import { PROMPT_HISTORY } from './PROMPT_HISTORY';
import { SuggestionScenario, type SuggestionScenarioValue } from './SuggestionScenario';

// #endregion

const SCENARIOS: ReadonlyArray<{ readonly value: SuggestionScenarioValue; readonly label: string }> = [
    { value: SuggestionScenario.Answers, label: 'Answers' },
    { value: SuggestionScenario.Slow, label: 'Slow' },
    { value: SuggestionScenario.Empty, label: 'No results' },
    { value: SuggestionScenario.Fails, label: 'Fails' },
];

const MINIMUM_LENGTHS: ReadonlyArray<number> = [1, 2, 3];

const DELAYS: ReadonlyArray<number> = [0, 300, 800];

const CITY_MESSAGES: ITextSuggestionMessages = {
    label: 'City suggestions',
    loading: 'Looking up cities…',
    empty: 'No city matches.',
    error: 'The lookup failed. Keep typing to try again.',
};

const PEOPLE_MESSAGES: ITextSuggestionMessages = {
    label: 'People',
    loading: 'Searching people…',
    empty: 'Nobody matches.',
    error: 'The people search failed.',
};

/**
 * The state of the input assistance page: the city and people suggestions, the prompt history and the quick note
 * form.
 */
@Injectable()
export class InputAssistancePageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _submitCount = signal(0);
    private readonly _lastSubmitIgnored = signal(false);
    private readonly _scenario = signal<SuggestionScenarioValue>(SuggestionScenario.Answers);
    private readonly _minimumLength = signal(2);
    private readonly _debounce = signal(300);
    private readonly _attributed = signal(true);
    private readonly _cityDisabled = signal(false);
    private readonly _city = signal('');
    private readonly _selectedCity = signal<ITextSuggestionOption | undefined>(undefined);
    private readonly _citySource = computed(() => createSuggestionSource(CITY_SUGGESTIONS, this._scenario()));
    private readonly _citySelection = computed(() => {
        const city = this._selectedCity();
        return city
            ? `ngpInputSuggestionSelected reported "${city.label}" (${city.group?.label ?? 'no country'}).`
            : 'ngpInputSuggestionSelected has not reported a city yet.';
    });
    private readonly _peopleSource = createSuggestionSource(PEOPLE_SUGGESTIONS, SuggestionScenario.Answers);
    private readonly _assigneeQuery = signal('');
    private readonly _assignee = signal<ITextSuggestionOption | undefined>(undefined);
    private readonly _history = signal<ReadonlyArray<string>>(PROMPT_HISTORY);
    private readonly _onlyWhenEmpty = signal(true);
    private readonly _historyDisabled = signal(false);
    private readonly _navigation = signal<IInputHistoryNavigationEvent | undefined>(undefined);
    private readonly _navigationReport = computed(() => {
        const event = this._navigation();
        if (!event) {
            return 'ngpInputHistoryNavigated has not reported a navigation yet.';
        }
        return event.historyIndex === null
            ? `ngpInputHistoryNavigated reported "${event.direction}": your draft is back.`
            : `ngpInputHistoryNavigated reported "${event.direction}": entry ${event.historyIndex + 1} of ${this._history().length}.`;
    });
    private readonly _noteTitle = signal('');
    private readonly _noteText = signal('');
    private readonly _noteReference = signal('');
    private readonly _notes = signal<ReadonlyArray<IQuickNote>>([]);
    private readonly _submitReport = computed(() => {
        const count = this._submitCount();
        if (count === 0) {
            return 'The form has not been submitted yet.';
        }
        const suffix = this._lastSubmitIgnored() ? ' The last one had no title, so the page added no note.' : '';
        return `The form was submitted ${count} ${count === 1 ? 'time' : 'times'}.${suffix}`;
    });
    private readonly _selectScenarioCommand = command<SuggestionScenarioValue>((scenario) => this._scenario.set(scenario));
    private readonly _selectMinimumLengthCommand = command<number>((length) => this._minimumLength.set(length));
    private readonly _selectDebounceCommand = command<number>((delay) => this._debounce.set(delay));
    private readonly _setAttributedCommand = command<boolean>((attributed) => this._attributed.set(attributed));
    private readonly _setCityDisabledCommand = command<boolean>((disabled) => this._cityDisabled.set(disabled));
    private readonly _changeCityCommand = command<string>((city) => this._city.set(city));
    private readonly _selectCityCommand = command<ITextSuggestionOption>((option) => this.onExecuteSelectCityCommand(option));
    private readonly _selectAssigneeCommand = command<ITextSuggestionOption>((option) => this.onExecuteSelectAssigneeCommand(option));
    private readonly _clearAssigneeCommand = command<void>(() => this.onExecuteClearAssigneeCommand());
    private readonly _setOnlyWhenEmptyCommand = command<boolean>((onlyWhenEmpty) => this._onlyWhenEmpty.set(onlyWhenEmpty));
    private readonly _setHistoryDisabledCommand = command<boolean>((disabled) => this._historyDisabled.set(disabled));
    private readonly _forgetHistoryCommand = command<void>(() => this._history.set([]));
    private readonly _navigateHistoryCommand = command<IInputHistoryNavigationEvent>((event) => this._navigation.set(event));
    private readonly _submitPromptCommand = command<string>((value) => this.onExecuteSubmitPromptCommand(value));
    private readonly _changeNoteTitleCommand = command<string>((title) => this._noteTitle.set(title));
    private readonly _changeNoteTextCommand = command<string>((text) => this._noteText.set(text));
    private readonly _changeNoteReferenceCommand = command<string>((reference) => this._noteReference.set(reference));
    private readonly _submitQuickNoteCommand = command<unknown>(() => this.onExecuteSubmitQuickNoteCommand());

    // #endregion

    // #region Properties

    /**
     * The selectable answers of the city source.
     */
    public get scenarios(): ReadonlyArray<{ readonly value: SuggestionScenarioValue; readonly label: string }> {
        return SCENARIOS;
    }

    /**
     * The selectable minimum query lengths.
     */
    public get minimumLengths(): ReadonlyArray<number> {
        return MINIMUM_LENGTHS;
    }

    /**
     * The selectable debounce delays in milliseconds.
     */
    public get delays(): ReadonlyArray<number> {
        return DELAYS;
    }

    /**
     * How the city source answers.
     */
    public get scenario(): Signal<SuggestionScenarioValue> {
        return this._scenario.asReadonly();
    }

    /**
     * The minimum query length of the city suggestions.
     */
    public get minimumLength(): Signal<number> {
        return this._minimumLength.asReadonly();
    }

    /**
     * The debounce of the city suggestions in milliseconds.
     */
    public get debounce(): Signal<number> {
        return this._debounce.asReadonly();
    }

    /**
     * Whether the city suggestions show an attribution.
     */
    public get attributed(): Signal<boolean> {
        return this._attributed.asReadonly();
    }

    /**
     * Whether the city text box is disabled.
     */
    public get cityDisabled(): Signal<boolean> {
        return this._cityDisabled.asReadonly();
    }

    /**
     * The text of the city text box.
     */
    public get city(): Signal<string> {
        return this._city.asReadonly();
    }

    /**
     * The labels of the city suggestion list.
     */
    public get cityMessages(): ITextSuggestionMessages {
        return CITY_MESSAGES;
    }

    /**
     * The city source; a new behavior is a new source and asks again.
     */
    public get citySource(): Signal<InputSuggestionSource> {
        return this._citySource;
    }

    /**
     * Describes the city selected last.
     */
    public get citySelection(): Signal<string> {
        return this._citySelection;
    }

    /**
     * The people source of the search box.
     */
    public get peopleSource(): InputSuggestionSource {
        return this._peopleSource;
    }

    /**
     * The labels of the people suggestion list.
     */
    public get peopleMessages(): ITextSuggestionMessages {
        return PEOPLE_MESSAGES;
    }

    /**
     * The text written into the search box.
     */
    public get assigneeQuery(): Signal<string> {
        return this._assigneeQuery.asReadonly();
    }

    /**
     * The person selected last.
     */
    public get assignee(): Signal<ITextSuggestionOption | undefined> {
        return this._assignee.asReadonly();
    }

    /**
     * The submitted prompts, oldest first.
     */
    public get history(): Signal<ReadonlyArray<string>> {
        return this._history.asReadonly();
    }

    /**
     * Whether a history session may start only in an empty prompt box.
     */
    public get onlyWhenEmpty(): Signal<boolean> {
        return this._onlyWhenEmpty.asReadonly();
    }

    /**
     * Whether history navigation is disabled.
     */
    public get historyDisabled(): Signal<boolean> {
        return this._historyDisabled.asReadonly();
    }

    /**
     * Describes the navigation the directive reported last.
     */
    public get navigationReport(): Signal<string> {
        return this._navigationReport;
    }

    /**
     * The title of the quick note.
     */
    public get noteTitle(): Signal<string> {
        return this._noteTitle.asReadonly();
    }

    /**
     * The text of the quick note.
     */
    public get noteText(): Signal<string> {
        return this._noteText.asReadonly();
    }

    /**
     * The reference of the quick note.
     */
    public get noteReference(): Signal<string> {
        return this._noteReference.asReadonly();
    }

    /**
     * The notes added through the form, newest first.
     */
    public get notes(): Signal<ReadonlyArray<IQuickNote>> {
        return this._notes.asReadonly();
    }

    /**
     * Describes the submissions of the quick note form.
     */
    public get submitReport(): Signal<string> {
        return this._submitReport;
    }

    /**
     * Chooses how the city source answers.
     */
    public get selectScenarioCommand(): Command<SuggestionScenarioValue> {
        return this._selectScenarioCommand;
    }

    /**
     * Chooses the minimum query length of the city suggestions.
     */
    public get selectMinimumLengthCommand(): Command<number> {
        return this._selectMinimumLengthCommand;
    }

    /**
     * Chooses the debounce of the city suggestions.
     */
    public get selectDebounceCommand(): Command<number> {
        return this._selectDebounceCommand;
    }

    /**
     * Shows or hides the attribution of the city suggestions.
     */
    public get setAttributedCommand(): Command<boolean> {
        return this._setAttributedCommand;
    }

    /**
     * Disables or enables the city text box.
     */
    public get setCityDisabledCommand(): Command<boolean> {
        return this._setCityDisabledCommand;
    }

    /**
     * Takes over the text typed into the city text box.
     */
    public get changeCityCommand(): Command<string> {
        return this._changeCityCommand;
    }

    /**
     * Writes the selected city into the text box.
     */
    public get selectCityCommand(): Command<ITextSuggestionOption> {
        return this._selectCityCommand;
    }

    /**
     * Writes the selected person into the search box.
     */
    public get selectAssigneeCommand(): Command<ITextSuggestionOption> {
        return this._selectAssigneeCommand;
    }

    /**
     * Removes the assignee and empties the search box.
     */
    public get clearAssigneeCommand(): Command<void> {
        return this._clearAssigneeCommand;
    }

    /**
     * Lets a history session start only in an empty prompt box, or in any.
     */
    public get setOnlyWhenEmptyCommand(): Command<boolean> {
        return this._setOnlyWhenEmptyCommand;
    }

    /**
     * Disables or enables history navigation.
     */
    public get setHistoryDisabledCommand(): Command<boolean> {
        return this._setHistoryDisabledCommand;
    }

    /**
     * Forgets every submitted prompt.
     */
    public get forgetHistoryCommand(): Command<void> {
        return this._forgetHistoryCommand;
    }

    /**
     * Keeps the navigation the directive reported.
     */
    public get navigateHistoryCommand(): Command<IInputHistoryNavigationEvent> {
        return this._navigateHistoryCommand;
    }

    /**
     * Adds a submitted prompt to the history.
     */
    public get submitPromptCommand(): Command<string> {
        return this._submitPromptCommand;
    }

    /**
     * Takes over the title typed into the quick note form.
     */
    public get changeNoteTitleCommand(): Command<string> {
        return this._changeNoteTitleCommand;
    }

    /**
     * Takes over the text typed into the quick note form.
     */
    public get changeNoteTextCommand(): Command<string> {
        return this._changeNoteTextCommand;
    }

    /**
     * Takes over the reference typed into the quick note form.
     */
    public get changeNoteReferenceCommand(): Command<string> {
        return this._changeNoteReferenceCommand;
    }

    /**
     * Adds the quick note when the form is submitted.
     */
    public get submitQuickNoteCommand(): Command<unknown> {
        return this._submitQuickNoteCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteSelectCityCommand(option: ITextSuggestionOption): void {
        this._selectedCity.set(option);
        this._city.set(option.label);
    }

    private onExecuteSelectAssigneeCommand(option: ITextSuggestionOption): void {
        this._assignee.set(option);
        this._assigneeQuery.set(option.label);
    }

    private onExecuteClearAssigneeCommand(): void {
        this._assignee.set(undefined);
        this._assigneeQuery.set('');
    }

    private onExecuteSubmitPromptCommand(value: string): void {
        const prompt = value.trim();
        if (prompt) {
            this._history.update((entries) => [...entries, prompt]);
        }
    }

    private onExecuteSubmitQuickNoteCommand(): void {
        this._submitCount.update((count) => count + 1);
        const title = this._noteTitle().trim();
        this._lastSubmitIgnored.set(!title);
        if (!title) {
            return;
        }
        this._notes.update((notes) => [{ id: this._submitCount(), title, text: this._noteText().trim(), reference: this._noteReference().trim() }, ...notes]);
        this._noteTitle.set('');
        this._noteText.set('');
        this._noteReference.set('');
    }

    // #endregion
}
