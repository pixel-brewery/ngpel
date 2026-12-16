// #region Imports

import { Injectable, signal, type Signal } from '@angular/core';
import type { FilterValues, IFilterDefinition } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { ISSUE_FILTERS } from './ISSUE_FILTERS';

// #endregion

/**
 * The state of the filter bar page: the filters of both bars and the last value each bar emitted.
 */
@Injectable()
export class FilterBarPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _advancedValue = signal<FilterValues | undefined>(undefined);
    private readonly _standardValue = signal<FilterValues | undefined>(undefined);
    private readonly _changeAdvancedValueCommand = command<FilterValues>((value) => this._advancedValue.set(value));
    private readonly _changeStandardValueCommand = command<FilterValues>((value) => this._standardValue.set(value));

    // #endregion

    // #region Properties

    /**
     * The filters of both bars.
     */
    public get filters(): ReadonlyArray<IFilterDefinition> {
        return ISSUE_FILTERS;
    }

    /**
     * The last value of the first bar.
     */
    public get advancedValue(): Signal<FilterValues | undefined> {
        return this._advancedValue.asReadonly();
    }

    /**
     * The last value of the second bar.
     */
    public get standardValue(): Signal<FilterValues | undefined> {
        return this._standardValue.asReadonly();
    }

    /**
     * Keeps the value the first bar emitted.
     */
    public get changeAdvancedValueCommand(): Command<FilterValues> {
        return this._changeAdvancedValueCommand;
    }

    /**
     * Keeps the value the second bar emitted.
     */
    public get changeStandardValueCommand(): Command<FilterValues> {
        return this._changeStandardValueCommand;
    }

    // #endregion
}
