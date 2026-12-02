// #region Imports

import { inject, InjectionToken } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';
import { CollectionExportService } from './CollectionExportService';
import type { ICollectionExportSurface } from './ICollectionExportSurface';
import { provideCollectionExport } from './provideCollectionExport';

// #endregion

/** Shows nothing and confirms the export with the first column as CSV. */
const confirming: ICollectionExportSurface = {
    open: (session) => {
        session.deselectAll();
        session.setColumnSelected('id', true);
        session.selectFormat('csv');
        session.confirm();
        return Promise.resolve();
    },
};

/** Closes without a decision. */
const closing: ICollectionExportSurface = { open: () => Promise.resolve() };

/** Fails to open. */
const failing: ICollectionExportSurface = { open: () => Promise.reject(new Error('no surface')) };

describe('CollectionExportService', () => {
    const request = {
        columns: [
            { key: 'id', header: 'ID' },
            { key: 'name', header: 'Name' },
        ],
    };

    afterEach(() => TestBed.resetTestingModule());

    it('returns what the user confirms in the registered user interface', async () => {
        // arrange
        TestBed.configureTestingModule({ providers: [provideCollectionExport(confirming)] });

        // act
        const result = await TestBed.inject(CollectionExportService).open(request);

        // assert
        expect(result).toEqual({ columns: [request.columns[0]], format: 'csv' });
    });

    it('counts a surface that closes without a decision as cancelled', async () => {
        // arrange
        TestBed.configureTestingModule({ providers: [provideCollectionExport(closing)] });

        // act
        const result = await TestBed.inject(CollectionExportService).open(request);

        // assert
        expect(result).toBeUndefined();
    });

    it('passes on the error of a user interface that fails', async () => {
        // arrange
        TestBed.configureTestingModule({ providers: [provideCollectionExport(failing)] });

        // act
        const result = TestBed.inject(CollectionExportService).open(request);

        // assert
        await expect(result).rejects.toThrow('no surface');
    });

    it('lets a surface inject what it needs', async () => {
        // arrange
        const token = new InjectionToken<string>('FORMAT');
        const injecting: ICollectionExportSurface = {
            open: (session) => {
                session.selectFormat(inject(token));
                session.confirm();
                return Promise.resolve();
            },
        };
        TestBed.configureTestingModule({ providers: [provideCollectionExport(injecting), { provide: token, useValue: 'ods' }] });

        // act
        const result = await TestBed.inject(CollectionExportService).open(request);

        // assert
        expect(result?.format).toBe('ods');
    });

    it('explains a missing user interface', async () => {
        // arrange
        const service = TestBed.inject(CollectionExportService);

        // act
        const result = service.open(request);

        // assert
        await expect(result).rejects.toThrow('provideCollectionExport');
    });
});
