// #region Imports

import type { Signal } from '@angular/core';
import type { FilterValues } from '../IFilterDefinition';
import type { ISavedFilter } from './ISavedFilter';
import type { ISavedFilterCreateRequest } from './ISavedFilterCreateRequest';

// #endregion

/**
 * Controller for list filter visibility, application and saved filters.
 *
 * @public
 */
export interface IFilterController {
    /**
     * Active filter values.
     */
    readonly activeFilters: Signal<FilterValues>;

    /**
     * Whether the filter panel is visible.
     */
    readonly isFilterVisible: Signal<boolean>;

    /**
     * Whether a filter is active.
     */
    readonly isFilterActive: Signal<boolean>;

    /**
     * Persisted saved filters.
     */
    readonly savedFilters: Signal<ReadonlyArray<ISavedFilter>>;

    /**
     * Toggles the filter panel.
     */
    toggleFilter(): void;

    /**
     * Closes the filter panel; closing an already closed panel has no effect.
     */
    closeFilter(): void;

    /**
     * Applies filter values and persists them as the live preference when one is configured.
     *
     * @param values - The filter values to apply; an empty object clears the filter.
     */
    applyFilter(values: FilterValues): void;

    /**
     * Saves filter values under a name.
     *
     * @param request - The name and values to save.
     */
    saveFilter(request: ISavedFilterCreateRequest): void;

    /**
     * Opens the filter panel and applies a saved filter; an unknown identifier is ignored.
     *
     * @param id - The identifier of the saved filter.
     */
    applySavedFilter(id: string): void;

    /**
     * Deletes a saved filter.
     *
     * @param id - The identifier of the saved filter.
     */
    deleteSavedFilter(id: string): void;
}
