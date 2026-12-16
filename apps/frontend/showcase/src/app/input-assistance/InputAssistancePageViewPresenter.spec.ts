import { TestBed } from '@angular/core/testing';
import type { ITextSuggestionOption } from '@pixel-brewery/ngpel-ui';
import { describe, expect, it } from 'vitest';
import { CITY_SUGGESTIONS } from './CITY_SUGGESTIONS';
import { InputAssistancePageViewPresenter } from './InputAssistancePageViewPresenter';
import { PROMPT_HISTORY } from './PROMPT_HISTORY';
import { SuggestionScenario } from './SuggestionScenario';

function setup(): InputAssistancePageViewPresenter {
    TestBed.configureTestingModule({ providers: [InputAssistancePageViewPresenter] });
    return TestBed.inject(InputAssistancePageViewPresenter);
}

describe('InputAssistancePageViewPresenter', () => {
    it('writes the selected city into the text box and reports it', () => {
        // arrange
        const presenter = setup();
        const city = CITY_SUGGESTIONS[0] as ITextSuggestionOption;

        // act
        presenter.selectCityCommand.execute(city);

        // assert
        expect([presenter.city(), presenter.citySelection()]).toEqual([
            city.label,
            `ngpInputSuggestionSelected reported "${city.label}" (${city.group?.label}).`,
        ]);
    });

    it('creates a new city source for another scenario', () => {
        // arrange
        const presenter = setup();
        const answering = presenter.citySource();

        // act
        presenter.selectScenarioCommand.execute(SuggestionScenario.Empty);

        // assert
        expect(presenter.citySource()).not.toBe(answering);
    });

    it('clears the assignee and the search box', () => {
        // arrange
        const presenter = setup();
        presenter.selectAssigneeCommand.execute(CITY_SUGGESTIONS[0] as ITextSuggestionOption);

        // act
        presenter.clearAssigneeCommand.execute();

        // assert
        expect([presenter.assignee(), presenter.assigneeQuery()]).toEqual([undefined, '']);
    });

    it('adds a trimmed prompt to the history and skips a blank one', () => {
        // arrange
        const presenter = setup();
        presenter.submitPromptCommand.execute('   ');

        // act
        presenter.submitPromptCommand.execute('  Who owns the release?  ');

        // assert
        expect(presenter.history()).toEqual([...PROMPT_HISTORY, 'Who owns the release?']);
    });

    it('reports the navigation back to the draft', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.navigateHistoryCommand.execute({ value: '', direction: 'restore-draft', historyIndex: null });

        // assert
        expect(presenter.navigationReport()).toBe('ngpInputHistoryNavigated reported "restore-draft": your draft is back.');
    });

    it('adds a quick note with a title and empties the form', () => {
        // arrange
        const presenter = setup();
        presenter.changeNoteTitleCommand.execute(' Call Ada ');
        presenter.changeNoteTextCommand.execute('About the board');
        presenter.changeNoteReferenceCommand.execute('T-12');

        // act
        presenter.submitQuickNoteCommand.execute(undefined);

        // assert
        expect([presenter.notes(), presenter.noteTitle(), presenter.submitReport()]).toEqual([
            [{ id: 1, title: 'Call Ada', text: 'About the board', reference: 'T-12' }],
            '',
            'The form was submitted 1 time.',
        ]);
    });

    it('ignores a quick note without a title', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.submitQuickNoteCommand.execute(undefined);

        // assert
        expect([presenter.notes(), presenter.submitReport()]).toEqual([
            [],
            'The form was submitted 1 time. The last one had no title, so the page added no note.',
        ]);
    });
});
