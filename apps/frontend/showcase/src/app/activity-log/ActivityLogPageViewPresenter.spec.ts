import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ACTIVITY_RECORDS } from './ACTIVITY_RECORDS';
import { ActivityLogPageViewPresenter } from './ActivityLogPageViewPresenter';

function setup(): ActivityLogPageViewPresenter {
    TestBed.configureTestingModule({ providers: [ActivityLogPageViewPresenter] });
    return TestBed.inject(ActivityLogPageViewPresenter);
}

function itemAt<T>(items: ReadonlyArray<T>, index: number): T {
    const item = items[index];
    if (item === undefined) {
        throw new Error(`No item at index ${index}.`);
    }
    return item;
}

describe('ActivityLogPageViewPresenter', () => {
    it('marks the entries above the fourth newest as unseen', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setMarkUnreadCommand.execute(true);

        // assert
        expect(presenter.unreadBoundary()).toBe(itemAt(ACTIVITY_RECORDS, 3).id);
    });

    it('keeps only the changes of the filtered person', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setFilteredCommand.execute(true);

        // assert
        expect(ACTIVITY_RECORDS.filter((record) => presenter.visibility()?.(record)).every((record) => record.actor === presenter.filteredActor)).toBe(true);
    });

    it('reports the entry the log asked to store as read', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.readCommand.execute(ACTIVITY_RECORDS[0]);

        // assert
        expect(presenter.readPosition()).toBe(`readRequested reported entry #${itemAt(ACTIVITY_RECORDS, 0).id} as the newest visible entry.`);
    });

    it('chooses how the simulated source answers', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectScenarioCommand.execute('failed');

        // assert
        expect(presenter.scenario()).toBe('failed');
    });
});
