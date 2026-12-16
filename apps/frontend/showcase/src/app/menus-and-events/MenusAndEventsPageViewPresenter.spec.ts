import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MenusAndEventsPageViewPresenter } from './MenusAndEventsPageViewPresenter';
import { StopMode } from './StopMode';

function setup(): MenusAndEventsPageViewPresenter {
    TestBed.configureTestingModule({ providers: [MenusAndEventsPageViewPresenter] });
    return TestBed.inject(MenusAndEventsPageViewPresenter);
}

describe('MenusAndEventsPageViewPresenter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('logs a key event that reached a row from its Delete button', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.logRowEventCommand.execute({ row: presenter.guardedRow, type: 'keydown', key: ' ', fromDelete: true });

        // assert
        expect(presenter.eventLog()).toEqual(['#1 Guarded row received keydown (Space) from Delete']);
    });

    it('counts the logged events per row', () => {
        // arrange
        const presenter = setup();
        presenter.logRowEventCommand.execute({ row: presenter.plainRow, type: 'click', key: null, fromDelete: false });

        // act
        presenter.logRowEventCommand.execute({ row: presenter.guardedRow, type: 'click', key: null, fromDelete: true });

        // assert
        expect(presenter.eventSummary()).toBe('Of the last 2 logged events, 1 reached the plain row and 1 reached the guarded row.');
    });

    it('binds the clicks to the directive in the clicks mode', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectStopModeCommand.execute(StopMode.Clicks);

        // assert
        expect(presenter.guardedDescription()).toBe('ngpStopEventPropagation stops click and dblclick');
    });

    it('cannot start a second countdown while one runs', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.startCountdownCommand.execute();

        // assert
        expect([presenter.canStartCountdown(), presenter.countdownLabel()]).toEqual([false, 'Opening both rows in 3 s']);
    });

    it('opens both rows when the countdown ends', () => {
        // arrange
        const presenter = setup();
        presenter.startCountdownCommand.execute();

        // act
        vi.advanceTimersByTime(3000);

        // assert
        expect([presenter.guardedOpenings(), presenter.plainRowState(), presenter.canStartCountdown()]).toEqual([1, 'opened 1 time', true]);
    });

    it('reports the chosen menu item', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.chooseMenuItemCommand.execute({ row: presenter.plainRow, item: 'Move to Done' });

        // assert
        expect(presenter.menuReport()).toBe('activated reported "Move to Done" on the plain row.');
    });
});
