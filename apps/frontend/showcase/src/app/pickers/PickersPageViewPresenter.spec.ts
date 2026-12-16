import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { PickersPageViewPresenter } from './PickersPageViewPresenter';

function setup(): PickersPageViewPresenter {
    TestBed.configureTestingModule({ providers: [PickersPageViewPresenter] });
    return TestBed.inject(PickersPageViewPresenter);
}

function itemAt<T>(items: ReadonlyArray<T>, index: number): T {
    const item = items[index];
    if (item === undefined) {
        throw new Error(`No item at index ${index}.`);
    }
    return item;
}

describe('PickersPageViewPresenter', () => {
    it('takes over the owner the person chose and counts the pick', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectOwnerCommand.execute('margaret');

        // assert
        expect([presenter.owner(), presenter.ownerPicks(), presenter.ownerLast()]).toEqual(['margaret', 1, 'margaret']);
    });

    it('restores the initial values and forgets every count', () => {
        // arrange
        const presenter = setup();
        presenter.selectReviewerCommand.execute('grace');
        presenter.countOwnerEventCommand.execute();

        // act
        presenter.resetCommand.execute();

        // assert
        expect([presenter.owner(), presenter.reviewer(), presenter.ownerEvents(), presenter.reviewerPicks()]).toEqual(['ada', null, 0, 0]);
    });

    it('reports the picked project', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.pickProjectCommand.execute(itemAt(presenter.projects(), 0));

        // assert
        expect(presenter.pickedReport()).toBe('Picked "Spring release".');
    });
});
