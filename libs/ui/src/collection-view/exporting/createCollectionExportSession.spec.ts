// #region Imports

import { describe, expect, it } from 'vitest';
import { createCollectionExportSession } from './createCollectionExportSession';

// #endregion

describe('createCollectionExportSession', () => {
    const columns = [
        { key: 'id', header: 'ID' },
        { key: 'name', header: 'Name' },
        { key: 'createdAt', header: 'Created at' },
    ];

    it('starts with every column and the first default format', () => {
        // arrange & act
        const session = createCollectionExportSession({ columns });

        // assert
        expect(session.selectedColumnKeys()).toEqual(['id', 'name', 'createdAt']);
        expect(session.selectedFormat()).toBe('xlsx');
        expect(session.formats).toEqual(['xlsx', 'csv', 'ods']);
        expect(session.canSelectAll()).toBe(false);
        expect(session.canDeselectAll()).toBe(true);
    });

    it('starts with the columns and the format of the request', () => {
        // arrange & act
        const session = createCollectionExportSession({ columns, selectedColumnKeys: ['name', 'unknown'], defaultFormat: 'csv' });

        // assert
        expect(session.selectedColumnKeys()).toEqual(['name']);
        expect(session.selectedFormat()).toBe('csv');
    });

    it('offers formats of the application', () => {
        // arrange
        const session = createCollectionExportSession({ columns, availableFormats: ['pdf', 'json'] });

        // act
        session.selectFormat('json');

        // assert
        expect(session.selectedFormat()).toBe('json');
    });

    it('refuses a request without formats to choose from', () => {
        // arrange
        const create = (): unknown => createCollectionExportSession({ columns, availableFormats: [] });

        // act & assert
        expect(create).toThrow('A collection export needs at least one format.');
    });

    it.each([
        [12.8, 12],
        [-3, 0],
        [Number.NaN, null],
        [undefined, null],
    ])('reads the record count %s as %s', (recordCount, expected) => {
        // arrange & act
        const session = createCollectionExportSession({ columns, recordCount });

        // assert
        expect(session.recordCount).toBe(expected);
    });

    it('confirms the selected columns in the order of the request', async () => {
        // arrange
        const session = createCollectionExportSession({ columns, selectedColumnKeys: [] });
        session.setColumnSelected('createdAt', true);
        session.setColumnSelected('id', true);
        session.setColumnSelected('unknown', true);

        // act
        const confirmed = session.confirm();

        // assert
        expect(confirmed).toBe(true);
        await expect(session.outcome).resolves.toEqual({ columns: [columns[0], columns[2]], format: 'xlsx' });
    });

    it('stays open without a column and confirms after one is selected', () => {
        // arrange
        const session = createCollectionExportSession({ columns });
        session.deselectAll();
        const refused = session.confirm();
        session.selectAll();

        // act
        const confirmed = session.confirm();

        // assert
        expect([refused, confirmed]).toEqual([false, true]);
        expect(session.isSettled()).toBe(true);
    });

    it('ignores a format that is not offered', () => {
        // arrange
        const session = createCollectionExportSession<string>({ columns, availableFormats: ['csv'] });

        // act
        session.selectFormat('pdf');

        // assert
        expect(session.selectedFormat()).toBe('csv');
    });

    it('resolves without a choice when it is cancelled', async () => {
        // arrange
        const session = createCollectionExportSession({ columns });

        // act
        session.cancel();

        // assert
        await expect(session.outcome).resolves.toBeUndefined();
    });

    it('keeps its outcome after it has ended', async () => {
        // arrange
        const session = createCollectionExportSession({ columns });
        session.confirm();

        // act
        session.deselectAll();
        session.setColumnSelected('id', false);
        session.selectFormat('csv');
        session.cancel();

        // assert
        expect(session.selectedColumnKeys()).toHaveLength(3);
        expect(session.canConfirm()).toBe(false);
        await expect(session.outcome).resolves.toEqual({ columns, format: 'xlsx' });
    });
});
