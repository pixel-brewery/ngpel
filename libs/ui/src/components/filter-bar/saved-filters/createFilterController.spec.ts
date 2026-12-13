// #region Imports

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { type IUserPreferenceStorage, provideUserPreferences, withUserPreferenceStorage } from '@pixel-brewery/ngpel-core/storage';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { FilterValues } from '../IFilterDefinition';
import { createFilterController } from './createFilterController';

// #endregion

const savedFilterController = vi.hoisted(() => ({
    savedFilters: () => [],
    save: vi.fn(),
    remove: vi.fn(),
    find: vi.fn(),
}));

vi.mock('./createSavedFilterController', () => ({
    createSavedFilterController: () => savedFilterController,
}));

describe('createFilterController', () => {
    const liveKey = 'live-filter-test';
    const preferences = new Map<string, unknown>();
    const storage: IUserPreferenceStorage = {
        read: (key, codec) => codec.parse(preferences.get(key)),
        write: (key, value, codec) => {
            preferences.set(key, codec.serialize(value));
        },
        remove: (key) => {
            preferences.delete(key);
        },
    };

    afterEach(() => {
        preferences.clear();
        vi.clearAllMocks();
        TestBed.resetTestingModule();
    });

    it('should close idempotently and reopen with the next toggle', () => {
        const controller = createController();

        controller.toggleFilter();

        expect(controller.isFilterVisible()).toBe(true);

        controller.closeFilter();
        controller.closeFilter();

        expect(controller.isFilterVisible()).toBe(false);

        controller.toggleFilter();

        expect(controller.isFilterVisible()).toBe(true);
    });

    it('restores legacy active values before applying any new filter', () => {
        // arrange
        const restoreValues = vi.fn();
        const applyFilterValues = vi.fn();
        const values = { search: 'report' };
        preferences.set(liveKey, { version: 2, values, isVisible: false });
        TestBed.configureTestingModule({ providers: [provideUserPreferences(withUserPreferenceStorage(() => storage))] });

        // act
        const controller = TestBed.runInInjectionContext(() =>
            createFilterController({
                savedFilterStorageKey: 'named',
                livePreference: { storageKey: liveKey, openWhenActive: true, restoreValues },
                activeFilters: signal(values),
                isFilterActive: signal(true),
                applyFilterValues,
            }),
        );

        // assert
        expect(restoreValues).toHaveBeenCalledWith(values);
        expect(controller.isFilterVisible()).toBe(true);
        expect(applyFilterValues).not.toHaveBeenCalled();
    });

    it('removes the active preference when the filter is cleared', () => {
        // arrange
        const values = { search: 'report' };
        preferences.set(liveKey, { version: 3, values });
        TestBed.configureTestingModule({ providers: [provideUserPreferences(withUserPreferenceStorage(() => storage))] });
        const controller = TestBed.runInInjectionContext(() =>
            createFilterController({
                savedFilterStorageKey: 'named',
                livePreference: { storageKey: liveKey, restoreValues: vi.fn() },
                activeFilters: signal(values),
                isFilterActive: signal(true),
                applyFilterValues: vi.fn(),
            }),
        );

        // act
        controller.applyFilter({});

        // assert
        expect(preferences.has(liveKey)).toBe(false);
    });

    it('opens the panel and applies the values of a saved filter', () => {
        // Arrange
        const applyFilterValues = vi.fn();
        const values = { search: 'report' };
        savedFilterController.find.mockReturnValue({ id: 'saved', name: 'Reports', values });
        const controller = createController(applyFilterValues);

        // Act
        controller.applySavedFilter('saved');

        // Assert
        expect(controller.isFilterVisible()).toBe(true);
        expect(applyFilterValues).toHaveBeenCalledExactlyOnceWith(values);
    });

    it('ignores an unknown saved filter', () => {
        // Arrange
        const applyFilterValues = vi.fn();
        savedFilterController.find.mockReturnValue(undefined);
        const controller = createController(applyFilterValues);

        // Act
        controller.applySavedFilter('missing');

        // Assert
        expect(controller.isFilterVisible()).toBe(false);
        expect(applyFilterValues).not.toHaveBeenCalled();
    });

    it('saves and deletes named filters through the saved filter store', () => {
        // Arrange
        const controller = createController();
        const values = { search: 'report' };

        // Act
        controller.saveFilter({ name: 'Reports', values });
        controller.deleteSavedFilter('saved');

        // Assert
        expect(savedFilterController.save).toHaveBeenCalledExactlyOnceWith('Reports', values);
        expect(savedFilterController.remove).toHaveBeenCalledExactlyOnceWith('saved');
    });

    it('requires an injection context', () => {
        // Arrange
        const create = (): unknown =>
            createFilterController({
                savedFilterStorageKey: 'outside',
                activeFilters: signal({}),
                isFilterActive: signal(false),
                applyFilterValues: () => undefined,
            });

        // Act / Assert
        expect(create).toThrow(/injection context/);
    });
});

function createController(applyFilterValues: (values: FilterValues) => void = () => undefined) {
    return TestBed.runInInjectionContext(() =>
        createFilterController({
            savedFilterStorageKey: 'filter-controller-test',
            activeFilters: signal({}),
            isFilterActive: signal(false),
            applyFilterValues,
        }),
    );
}
