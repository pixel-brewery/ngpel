import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ValueMagnitudePageViewPresenter } from './ValueMagnitudePageViewPresenter';

function setup(): ValueMagnitudePageViewPresenter {
    TestBed.configureTestingModule({ providers: [ValueMagnitudePageViewPresenter] });
    return TestBed.inject(ValueMagnitudePageViewPresenter);
}

describe('ValueMagnitudePageViewPresenter', () => {
    it('adds a step to the value', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.addCommand.execute(1000);

        // assert
        expect(presenter.valueSummary()).toBe('ngpValueMagnitude is 1,005; its absolute value is 1,005.');
    });

    it('multiplies the value', () => {
        // arrange
        const presenter = setup();
        presenter.addCommand.execute(-10);

        // act
        presenter.multiplyCommand.execute(10);

        // assert
        expect(presenter.valueSummary()).toBe('ngpValueMagnitude is -50; its absolute value is 50.');
    });

    it('resets the value to zero', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.resetCommand.execute();

        // assert
        expect(presenter.value()).toBe(0);
    });
});
