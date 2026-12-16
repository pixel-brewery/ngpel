import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { AssignSheet } from './AssignSheet';
import type { IAssignSheetData } from './IAssignSheetData';
import { PointerAndScrollPageViewPresenter } from './PointerAndScrollPageViewPresenter';

function setup(): { presenter: PointerAndScrollPageViewPresenter; open: ReturnType<typeof vi.fn<(data: IAssignSheetData) => void>> } {
    const open = vi.fn<(data: IAssignSheetData) => void>();
    TestBed.configureTestingModule({
        providers: [PointerAndScrollPageViewPresenter, { provide: AssignSheet, useValue: { open } }],
    });
    return { presenter: TestBed.inject(PointerAndScrollPageViewPresenter), open };
}

function itemAt<T>(items: ReadonlyArray<T>, index: number): T {
    const item = items[index];
    if (item === undefined) {
        throw new Error(`No item at index ${index}.`);
    }
    return item;
}

describe('PointerAndScrollPageViewPresenter', () => {
    it('logs an idle transition with the timeout in seconds', () => {
        // arrange
        const { presenter } = setup();
        presenter.selectTimeoutCommand.execute(5000);

        // act
        presenter.logIdleCommand.execute(true);

        // assert
        expect(presenter.idleLog()).toEqual(['#1 isIdle became true after 5 s without activity']);
    });

    it('counts the scroll events per list', () => {
        // arrange
        const { presenter } = setup();
        presenter.countScrollCommand.execute('plain');
        presenter.countScrollCommand.execute('bounded');

        // act
        presenter.countScrollCommand.execute('bounded');

        // assert
        expect(presenter.wheelReport()).toBe('The document-level listener received 1 wheel or touch events from the plain list and 2 from the bounded list.');
    });

    it('resets the scroll counters', () => {
        // arrange
        const { presenter } = setup();
        presenter.countScrollCommand.execute('plain');

        // act
        presenter.resetCountersCommand.execute();

        // assert
        expect(presenter.wheelReport()).toBe('The document-level listener received 0 wheel or touch events from the plain list and 0 from the bounded list.');
    });

    it('opens the sheet with the shared scroll report and assignment', () => {
        // arrange
        const { presenter, open } = setup();

        // act
        presenter.openSheetCommand.execute();

        // assert
        expect(open).toHaveBeenCalledWith({ wheelReport: presenter.wheelReport, assignCommand: presenter.assignCommand });
    });

    it('reports the person assigned in the sheet', () => {
        // arrange
        const { presenter, open } = setup();
        presenter.openSheetCommand.execute();

        // act
        itemAt(open.mock.calls, 0)[0].assignCommand.execute('Grace Hopper');

        // assert
        expect(presenter.assignmentReport()).toBe('activated reported Grace Hopper.');
    });
});
