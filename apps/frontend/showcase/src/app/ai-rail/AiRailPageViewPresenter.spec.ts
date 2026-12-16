import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AiRailPageViewPresenter } from './AiRailPageViewPresenter';

function setup(): AiRailPageViewPresenter {
    TestBed.configureTestingModule({ providers: [AiRailPageViewPresenter] });
    return TestBed.inject(AiRailPageViewPresenter);
}

describe('AiRailPageViewPresenter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('marks the first rail busy while its operation runs', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.askCommand.execute('Who owns search?');

        // assert
        expect([presenter.inlineLoading(), presenter.inlineFeedback()]).toEqual([true, 'execute: Ask ran with "Who owns search?".']);
    });

    it('hands the answer to the first rail after the latency', () => {
        // arrange
        const presenter = setup();
        presenter.summarizeCommand.execute();

        // act
        vi.advanceTimersByTime(1800);

        // assert
        expect([presenter.inlineLoading(), presenter.inlineHasResult()]).toEqual([false, true]);
    });

    it('withholds the result while No result is on', () => {
        // arrange
        const presenter = setup();
        presenter.summarizeCommand.execute();
        vi.advanceTimersByTime(1800);

        // act
        presenter.setNoResultCommand.execute(true);

        // assert
        expect(presenter.inlineHasResult()).toBe(false);
    });

    it('hands the answer of the second rail only to the second rail', () => {
        // arrange
        const presenter = setup();
        presenter.suggestNextStepsCommand.execute();

        // act
        vi.advanceTimersByTime(1800);

        // assert
        expect([presenter.drawerLoading(), presenter.drawerAnswer() !== null, presenter.inlineAnswer()]).toEqual([false, true, null]);
    });

    it('reports the partial status before the fallback status', () => {
        // arrange
        const presenter = setup();
        presenter.setFallbackCommand.execute(true);

        // act
        presenter.setPartialCommand.execute(true);

        // assert
        expect([presenter.statusLabel(), presenter.statusVariant()]).toEqual(['Partial', 'warning']);
    });
});
