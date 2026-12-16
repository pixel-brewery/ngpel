import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { PagePathPageViewPresenter } from './PagePathPageViewPresenter';

function setup(): PagePathPageViewPresenter {
    TestBed.configureTestingModule({ providers: [PagePathPageViewPresenter] });
    return TestBed.inject(PagePathPageViewPresenter);
}

function itemAt<T>(items: ReadonlyArray<T>, index: number): T {
    const item = items[index];
    if (item === undefined) {
        throw new Error(`No item at index ${index}.`);
    }
    return item;
}

describe('PagePathPageViewPresenter', () => {
    it('goes up to a parent level when the level navigates', () => {
        // arrange
        const presenter = setup();

        // act
        itemAt(presenter.levels(), 1).navigate?.();

        // assert
        expect([presenter.depth(), presenter.activation()]).toEqual([2, 'Projects was activated.']);
    });

    it('marks the Projects level unavailable', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setProjectsUnavailableCommand.execute(true);

        // assert
        expect(presenter.levels().map((level) => level.disabled)).toEqual([false, true, false, false]);
    });

    it('follows the breakpoint when the layout mode is automatic', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.selectCompactModeCommand.execute('auto');

        // assert
        expect(presenter.compact()).toBeNull();
    });

    it('cannot archive while archiving is not allowed', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setArchiveAllowedCommand.execute(false);

        // assert
        expect(presenter.archiveCommand.canExecute()).toBe(false);
    });

    it('reports the starred filter toggle', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setStarredOnlyCommand.execute(true);

        // assert
        expect([presenter.starredOnly(), presenter.toolbarReport()]).toEqual([true, 'Starred only on']);
    });

    it('unmounts the nested path from its parent level', () => {
        // arrange
        const presenter = setup();
        presenter.setNestedPathCommand.execute(true);

        // act
        itemAt(presenter.nestedLevels, 0).navigate?.();

        // assert
        expect(presenter.nestedPath()).toBe(false);
    });
});
