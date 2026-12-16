import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { BRAND_PALETTE } from './BRAND_PALETTE';
import { ColorSelectorPageViewPresenter } from './ColorSelectorPageViewPresenter';

function setup(): ColorSelectorPageViewPresenter {
    TestBed.configureTestingModule({ providers: [ColorSelectorPageViewPresenter] });
    return TestBed.inject(ColorSelectorPageViewPresenter);
}

describe('ColorSelectorPageViewPresenter', () => {
    it('offers the brand palette when it is chosen', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectPaletteCommand.execute('brand');

        // assert
        expect(presenter.palette()).toBe(BRAND_PALETTE);
    });

    it('reports the value and the color colorSelected reported', () => {
        // arrange
        const presenter = setup();
        presenter.changeSelectedColorCommand.execute('#112233');

        // act
        presenter.reportSelectedColorCommand.execute('#112233');

        // assert
        expect(presenter.selectionReport()).toBe('Value #112233. colorSelected reported #112233.');
    });

    it('sets the form field back to its sample color', () => {
        // arrange
        const presenter = setup();
        presenter.themeForm.accent().value.set('#000000');

        // act
        presenter.resetAccentCommand.execute();

        // assert
        expect(presenter.themeForm.accent().value()).toBe('#3B82F6');
    });

    it('shows the color the eye dropper reported', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.dropColorCommand.execute('#ABCDEF');

        // assert
        expect([presenter.droppedColor(), presenter.dropperReport()]).toEqual(['#ABCDEF', 'colorChange reported #ABCDEF.']);
    });

    it('counts every missing browser capability', () => {
        // arrange
        const presenter = setup();
        presenter.reportUnsupportedCommand.execute();

        // act
        presenter.reportUnsupportedCommand.execute();

        // assert
        expect(presenter.unsupportedCount()).toBe(2);
    });
});
