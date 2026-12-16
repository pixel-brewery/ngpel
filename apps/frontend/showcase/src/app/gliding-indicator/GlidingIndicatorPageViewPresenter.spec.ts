import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { GlidingIndicatorPageViewPresenter } from './GlidingIndicatorPageViewPresenter';

function setup(): GlidingIndicatorPageViewPresenter {
    TestBed.configureTestingModule({ providers: [GlidingIndicatorPageViewPresenter] });
    return TestBed.inject(GlidingIndicatorPageViewPresenter);
}

describe('GlidingIndicatorPageViewPresenter', () => {
    it('reports a cleared range and cannot clear it again', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.clearRangeCommand.execute();

        // assert
        expect([presenter.rangeReport(), presenter.clearRangeCommand.canExecute()]).toEqual([
            'Nothing is active: the directive removed data-ngp-indicator and the indicator is hidden.',
            false,
        ]);
    });

    it('cannot move before the first section', () => {
        // arrange
        const presenter = setup();

        // act
        const canMove = presenter.previousSectionCommand.canExecute();

        // assert
        expect(canMove).toBe(false);
    });

    it('moves to the next section', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.nextSectionCommand.execute();

        // assert
        expect([presenter.sectionIndex(), presenter.activeSection()]).toEqual([1, 'Tasks']);
    });

    it('cannot move past the last section', () => {
        // arrange
        const presenter = setup();
        presenter.selectSectionCommand.execute(presenter.sections.length - 1);

        // act
        const canMove = presenter.nextSectionCommand.canExecute();

        // assert
        expect(canMove).toBe(false);
    });
});
