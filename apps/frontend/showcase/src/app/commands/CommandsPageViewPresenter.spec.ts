import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CommandsPageViewPresenter } from './CommandsPageViewPresenter';

function setup(): CommandsPageViewPresenter {
    TestBed.configureTestingModule({ providers: [CommandsPageViewPresenter] });
    return TestBed.inject(CommandsPageViewPresenter);
}

function itemAt<T>(items: ReadonlyArray<T>, index: number): T {
    const item = items[index];
    if (item === undefined) {
        throw new Error(`No item at index ${index}.`);
    }
    return item;
}

describe('CommandsPageViewPresenter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('closes the approve gate while approval is not allowed', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setApprovalAllowedCommand.execute(false);

        // assert
        expect(presenter.approveCommand.canExecute()).toBe(false);
    });

    it('counts a running sync in the loading ref', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.syncCommand.execute(undefined);

        // assert
        expect([presenter.runningOperations(), presenter.syncCommand.isExecuting(), presenter.log()[0]]).toEqual([1, true, '#1 Sync now started (run 1)']);
    });

    it('consumes the failure of the upload and leaves the loading ref', async () => {
        // arrange
        const presenter = setup();
        presenter.uploadCommand.execute(undefined);

        // act
        await vi.advanceTimersByTimeAsync(1000);

        // assert
        expect([presenter.runningOperations(), presenter.log()[0]]).toEqual([0, '#2 Upload rejected; asyncCommand consumed the error']);
    });

    it('keeps the error of a failed report run', async () => {
        // arrange
        const presenter = setup();
        presenter.setFailReportCommand.execute(true);
        presenter.generateReportCommand.execute(undefined);

        // act
        await vi.advanceTimersByTimeAsync(1200);

        // assert
        expect(presenter.reportOutcome()).toBe('error(): Run 1: the sample data source timed out. · result(): null');
    });

    it('hands the fixed parameter to the priority command', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setPriorityCommand.execute('High');

        // assert
        expect([presenter.priority(), presenter.log()[0]]).toEqual(['High', '#1 Set priority executed with the parameter "High"']);
    });

    it('unregisters a child from the composite', () => {
        // arrange
        const presenter = setup();
        const notifyTeam = itemAt(presenter.children, 2);

        // act
        presenter.unregisterChildCommand.execute(notifyTeam);

        // assert
        expect([presenter.saveAllCommand.count(), presenter.registered()]).toEqual([2, ['Save title', 'Save attachments']]);
    });

    it('cannot save all while the form is invalid', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.setFormValidCommand.execute(false);

        // assert
        expect(presenter.saveAllCommand.canExecute()).toBe(false);
    });

    it('logs what reached the surrounding container', () => {
        // arrange
        const presenter = setup();

        // act
        presenter.logContainerClickCommand.execute(true);

        // assert
        expect(presenter.log()).toEqual(['#1 The surrounding container received the click (defaultPrevented: true)']);
    });

    it('cannot clear an empty log', () => {
        // arrange
        const presenter = setup();

        // act
        const canClear = presenter.clearLogCommand.canExecute();

        // assert
        expect(canClear).toBe(false);
    });
});
