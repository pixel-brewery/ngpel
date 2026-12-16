import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { VoiceSessionPageViewPresenter } from './VoiceSessionPageViewPresenter';

function setup(): VoiceSessionPageViewPresenter {
    TestBed.configureTestingModule({ providers: [VoiceSessionPageViewPresenter] });
    return TestBed.inject(VoiceSessionPageViewPresenter);
}

describe('VoiceSessionPageViewPresenter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('grants a requested microphone state', () => {
        // arrange
        const presenter = setup();
        presenter.setAssistantSpeakingCommand.execute(false);

        // act
        presenter.requestMicrophoneMutedCommand.execute(true);

        // assert
        expect([presenter.microphoneMuted(), presenter.orbState(), presenter.lastRequest()]).toEqual([true, 'idle', 'microphoneMutedChange requested muted.']);
    });

    it('thinks while the end request is processed', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.endCommand.execute();

        // assert
        expect([presenter.endBusy(), presenter.orbState()]).toEqual([true, 'thinking']);
    });

    it('ends the session after the delay', () => {
        // arrange
        const presenter = setup();
        presenter.endCommand.execute();

        // act
        vi.advanceTimersByTime(1500);

        // assert
        expect([presenter.ended(), presenter.endBusy(), presenter.orbState()]).toEqual([true, false, 'completed']);
    });

    it('starts a new session', () => {
        // arrange
        const presenter = setup();
        presenter.endCommand.execute();
        vi.advanceTimersByTime(1500);

        // act
        presenter.restartCommand.execute();

        // assert
        expect([presenter.ended(), presenter.orbState(), presenter.lastRequest()]).toEqual([false, 'speaking', 'A new session started.']);
    });

    it('cancels a pending end when the page is left', () => {
        // arrange
        const presenter = setup();
        presenter.endCommand.execute();
        TestBed.resetTestingModule();

        // act
        vi.advanceTimersByTime(1500);

        // assert
        expect(presenter.ended()).toBe(false);
    });

    it('maps the assistant audio availability to the controls input', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectAvailabilityCommand.execute('unavailable');

        // assert
        expect(presenter.assistantAudioAvailable()).toBe(false);
    });
});
