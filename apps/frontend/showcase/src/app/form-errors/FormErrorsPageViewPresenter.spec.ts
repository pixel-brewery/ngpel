import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { FormErrorsPageViewPresenter } from './FormErrorsPageViewPresenter';
import { SHIPPING_SAMPLE } from './SHIPPING_SAMPLE';

function setup(): FormErrorsPageViewPresenter {
    TestBed.configureTestingModule({ providers: [FormErrorsPageViewPresenter] });
    return TestBed.inject(FormErrorsPageViewPresenter);
}

describe('FormErrorsPageViewPresenter', () => {
    it('fills the shipping form without the postcode', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.fillShippingCommand.execute(false);

        // assert
        expect(presenter.shippingForm().value()).toEqual({ ...SHIPPING_SAMPLE, postcode: '' });
    });

    it('reports an invalid save from the toolbar', async () => {
        // arrange
        const presenter = setup();

        // act
        presenter.saveFromToolbarCommand.execute();
        await Promise.resolve();

        // assert
        expect(presenter.saveReport()).toBe('The form is invalid: the first invalid field was revealed and focused.');
    });

    it('saves a complete address from the toolbar', async () => {
        // arrange
        const presenter = setup();
        presenter.fillShippingCommand.execute(true);

        // act
        presenter.saveFromToolbarCommand.execute();
        await new Promise((resolve) => setTimeout(resolve));

        // assert
        expect(presenter.saveReport()).toBe('The address was saved (1 time).');
    });

    it('empties the form and forgets the last attempt', async () => {
        // arrange
        const presenter = setup();
        presenter.saveFromToolbarCommand.execute();
        await Promise.resolve();

        // act
        presenter.clearShippingCommand.execute();

        // assert
        expect([presenter.shippingForm.recipient().value(), presenter.saveReport()]).toEqual(['', 'Nothing submitted yet.']);
    });

    it('requests focus for the chosen field with a new request marker', () => {
        // arrange
        const presenter = setup();
        presenter.selectKeyCommand.execute('owner');

        // act
        presenter.requestFocusCommand.execute();

        // assert
        expect([presenter.focusKey(), presenter.focusRequest(), presenter.summary()]).toEqual(['owner', 1, 'Request #1 named "owner".']);
    });

    it('reports the fallback when the billing contact is not rendered', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.requestFocusCommand.execute();

        // assert
        expect(presenter.summary()).toBe('Request #1 named "billing", which is not rendered: focus fell back to this summary.');
    });

    it('passes no scroll alignment for No scroll', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectScrollCommand.execute('none');

        // assert
        expect(presenter.scrollBlock()).toBeNull();
    });
});
