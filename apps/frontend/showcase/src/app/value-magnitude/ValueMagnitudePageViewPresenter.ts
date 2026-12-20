// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IMetricSample } from './IMetricSample';
import { METRIC_SAMPLES } from './METRIC_SAMPLES';

// #endregion

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');
const STEPS: ReadonlyArray<number> = [-1000, -10, 10, 1000];

/**
 * The state of the value magnitude page: the key figures and the value to size.
 */
@Injectable()
export class ValueMagnitudePageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _value = signal(5);
    private readonly _valueSummary = computed(
        () => `ngpValueMagnitude is ${NUMBER_FORMAT.format(this._value())}; its absolute value is ${NUMBER_FORMAT.format(Math.abs(this._value()))}.`,
    );
    private readonly _addCommand = command<number>((step) => this._value.update((value) => value + step));
    private readonly _multiplyCommand = command<number>((factor) => this._value.update((value) => value * factor));
    private readonly _resetCommand = command<void>(() => this._value.set(0));

    // #endregion

    // #region Properties

    /**
     * The key figures of the first section.
     */
    public get metrics(): ReadonlyArray<IMetricSample> {
        return METRIC_SAMPLES;
    }

    /**
     * The steps the value buttons add.
     */
    public get steps(): ReadonlyArray<number> {
        return STEPS;
    }

    /**
     * The value of the second section.
     */
    public get value(): Signal<number> {
        return this._value.asReadonly();
    }

    /**
     * Describes the value of the second section.
     */
    public get valueSummary(): Signal<string> {
        return this._valueSummary;
    }

    /**
     * Adds a step to the value of the second section.
     */
    public get addCommand(): Command<number> {
        return this._addCommand;
    }

    /**
     * Multiplies the value of the second section.
     */
    public get multiplyCommand(): Command<number> {
        return this._multiplyCommand;
    }

    /**
     * Resets the value of the second section to zero.
     */
    public get resetCommand(): Command<void> {
        return this._resetCommand;
    }

    // #endregion
}
