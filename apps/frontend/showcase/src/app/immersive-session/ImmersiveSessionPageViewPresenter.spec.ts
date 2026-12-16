import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ImmersiveSessionPageViewPresenter } from './ImmersiveSessionPageViewPresenter';

function setup(): ImmersiveSessionPageViewPresenter {
    TestBed.configureTestingModule({ providers: [ImmersiveSessionPageViewPresenter] });
    return TestBed.inject(ImmersiveSessionPageViewPresenter);
}

describe('ImmersiveSessionPageViewPresenter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('connects first when the session starts', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.startCommand.execute();

        // assert
        expect([presenter.phase(), presenter.orbState()]).toEqual(['connecting', 'thinking']);
    });

    it('goes live after the simulated connection', () => {
        // arrange
        const presenter = setup();
        presenter.startCommand.execute();

        // act
        vi.advanceTimersByTime(1500);

        // assert
        expect([presenter.phase(), presenter.orbState(), presenter.phaseVariant()]).toEqual(['live', 'speaking', 'success']);
    });

    it('cancels the pending connection when a phase is chosen', () => {
        // arrange
        const presenter = setup();
        presenter.startCommand.execute();
        presenter.selectPhaseCommand.execute('preflight');

        // act
        vi.advanceTimersByTime(1500);

        // assert
        expect(presenter.phase()).toBe('preflight');
    });

    it('completes the session from the overlay', () => {
        // arrange
        const presenter = setup();
        presenter.setOverlayOpenCommand.execute(true);

        // act
        presenter.completeCommand.execute();

        // assert
        expect([presenter.overlayOpen(), presenter.phase(), presenter.events()]).toEqual([false, 'completed', 'The session was completed from the overlay.']);
    });

    it('uses an explicit rail state only for the closed, preview and pinned modes', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectRailModeCommand.execute('pinned');

        // assert
        expect(presenter.railState()).toBe('pinned');
    });

    it('reports the modal layer registration and its release', () => {
        // arrange
        const presenter = setup();
        const release = presenter.registerModalLayer(document.createElement('section'));

        // act
        release();

        // assert
        expect(presenter.events()).toBe('The modal layer registration was released.');
    });
});
