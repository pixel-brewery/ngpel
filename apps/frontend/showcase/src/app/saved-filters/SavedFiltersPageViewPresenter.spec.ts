import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import type { ISavedFilterClose } from './ISavedFilterClose';
import { SAVED_FILTERS } from './SAVED_FILTERS';
import { SavedFilterOverlay } from './SavedFilterOverlay';
import { SavedFiltersPageViewPresenter } from './SavedFiltersPageViewPresenter';
import { TASK_FILTERS } from './TASK_FILTERS';

function setup(): { presenter: SavedFiltersPageViewPresenter; open: ReturnType<typeof vi.fn>; closed: Subject<ISavedFilterClose> } {
    const closed = new Subject<ISavedFilterClose>();
    const open = vi.fn(() => closed.asObservable());
    TestBed.configureTestingModule({
        providers: [SavedFiltersPageViewPresenter, { provide: SavedFilterOverlay, useValue: { open } }],
    });
    return { presenter: TestBed.inject(SavedFiltersPageViewPresenter), open, closed };
}

function itemAt<T>(items: ReadonlyArray<T>, index: number): T {
    const item = items[index];
    if (item === undefined) {
        throw new Error(`No item at index ${index}.`);
    }
    return item;
}

describe('SavedFiltersPageViewPresenter', () => {
    it('opens the overlay in the chosen presentation for the values of the filter', () => {
        // arrange
        const { presenter, open } = setup();
        presenter.selectPresentationCommand.execute('dialog');

        // act
        presenter.saveCopyCommand.execute(itemAt(SAVED_FILTERS, 0));

        // assert
        expect(open).toHaveBeenCalledWith('dialog', { filters: TASK_FILTERS, values: itemAt(SAVED_FILTERS, 0).values });
    });

    it('adds a copy when the overlay closes with a name', () => {
        // arrange
        const { presenter, closed } = setup();
        presenter.saveCopyCommand.execute(itemAt(SAVED_FILTERS, 0));

        // act
        closed.next({ reason: 'positive', result: { name: 'Mine', values: { status: 'open' } } });

        // assert
        expect(presenter.filters().at(-1)).toMatchObject({ id: 'copy-1', name: 'Mine', values: { status: 'open' } });
    });

    it('reports a close without a result and adds nothing', () => {
        // arrange
        const { presenter, closed } = setup();
        presenter.saveCopyCommand.execute(itemAt(SAVED_FILTERS, 0));

        // act
        closed.next({ reason: 'negative' });

        // assert
        expect([presenter.filters().length, presenter.closeReport()]).toEqual([SAVED_FILTERS.length, 'The overlay closed with "negative" and no result.']);
    });

    it('removes the saved copies', () => {
        // arrange
        const { presenter, closed } = setup();
        presenter.saveCopyCommand.execute(itemAt(SAVED_FILTERS, 0));
        closed.next({ reason: 'positive', result: { name: 'Mine', values: {} } });

        // act
        presenter.removeCopiesCommand.execute();

        // assert
        expect(presenter.filters()).toEqual(SAVED_FILTERS);
    });
});
