import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { CollectionListPageViewPresenter } from './CollectionListPageViewPresenter';
import { PROJECT_ITEMS } from './PROJECT_ITEMS';

function setup(): CollectionListPageViewPresenter {
    TestBed.configureTestingModule({ providers: [CollectionListPageViewPresenter] });
    return TestBed.inject(CollectionListPageViewPresenter);
}

function itemAt<T>(items: ReadonlyArray<T>, index: number): T {
    const item = items[index];
    if (item === undefined) {
        throw new Error(`No item at index ${index}.`);
    }
    return item;
}

describe('CollectionListPageViewPresenter', () => {
    it('sorts the second list by name when the sort menu chooses it', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.applyMenuOptionCommand.execute({ menuId: 'sort', optionId: 'name' });

        // assert
        expect(presenter.menuItems().map((project) => project.name)).toEqual(
            PROJECT_ITEMS.filter((project) => project.status !== 'Archived')
                .map((project) => project.name)
                .sort((left, right) => left.localeCompare(right)),
        );
    });

    it('shows the archived projects when the view menu toggles them', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.applyMenuOptionCommand.execute({ menuId: 'view', optionId: 'archived' });

        // assert
        expect([presenter.menuItems().length, itemAt(itemAt(presenter.menus(), 1).options, 0).checked]).toEqual([PROJECT_ITEMS.length, true]);
    });

    it('empties the first collection', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setEmptyCommand.execute(true);

        // assert
        expect(presenter.stateItems()).toEqual([]);
    });

    it('reports the activated project', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.activateCommand.execute(itemAt(PROJECT_ITEMS, 0));

        // assert
        expect(presenter.activation()).toBe(`itemActivated reported "${itemAt(PROJECT_ITEMS, 0).name}".`);
    });
});
