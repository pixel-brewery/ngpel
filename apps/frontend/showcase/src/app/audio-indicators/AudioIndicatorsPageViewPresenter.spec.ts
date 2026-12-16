import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AudioIndicatorsPageViewPresenter } from './AudioIndicatorsPageViewPresenter';

function setup(): AudioIndicatorsPageViewPresenter {
    TestBed.configureTestingModule({ providers: [AudioIndicatorsPageViewPresenter] });
    return TestBed.inject(AudioIndicatorsPageViewPresenter);
}

describe('AudioIndicatorsPageViewPresenter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('describes the level and percentage of the first orb', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setOrbLevelCommand.execute(0.8);

        // assert
        expect(presenter.orbAriaLabel()).toBe('Voice activity: listening, level 80 percent');
    });

    it('reports the waveform error', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.reportAudioErrorCommand.execute('No audio context');

        // assert
        expect(presenter.audioErrorFeedback()).toBe('audioError reported "No audio context".');
    });

    it('describes a plausible level for the chosen quality', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectQualityCommand.execute('poor');

        // assert
        expect(presenter.qualityDescription()).toBe('-38 dBFS');
    });

    it('samples the simulated signal while it runs', () => {
        // arrange
        const presenter = setup();
        TestBed.tick();

        // act
        vi.advanceTimersByTime(80 * 3);

        // assert
        expect([presenter.tick(), presenter.simulationSummary()]).toEqual([2, 'Tick 2: level 0.02, classified as no-signal.']);
    });

    it('reports an unknown quality while the simulated signal is stopped', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setSimulatingCommand.execute(false);

        // assert
        expect([presenter.simulatedQuality(), presenter.simulatedDescription()]).toEqual(['unknown', null]);
    });
});
