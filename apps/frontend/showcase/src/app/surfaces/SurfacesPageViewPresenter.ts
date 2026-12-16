// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import type { IMetricSample } from './IMetricSample';
import { METRIC_SAMPLES } from './METRIC_SAMPLES';
import { PAPER_DOCUMENTS } from './PAPER_DOCUMENTS';
import type { SurfaceWidth } from './SurfaceWidth';

// #endregion

const NUMBER_FORMAT = new Intl.NumberFormat('en-US');
const CUSTOM_LABEL = 'Spring release report';
const WIDTHS: ReadonlyArray<SurfaceWidth> = ['Narrow', 'Medium', 'Full'];
const STEPS: ReadonlyArray<number> = [-1000, -10, 10, 1000];

/**
 * The state of the surfaces page: the document on the paper, the width around it, its label and the value to size.
 */
@Injectable()
export class SurfacesPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _length = signal<'short' | 'long'>('long');
    private readonly _width = signal<SurfaceWidth>('Full');
    private readonly _customLabel = signal(false);
    private readonly _value = signal(5);
    private readonly _document = computed(() => PAPER_DOCUMENTS[this._length()]);
    private readonly _labelSummary = computed(() =>
        this._customLabel()
            ? `The paper is a document region labelled "${CUSTOM_LABEL}" through its ariaLabel input.`
            : 'The paper is a document region with its built-in label "Document".',
    );
    private readonly _valueSummary = computed(
        () => `ngpValueMagnitude is ${NUMBER_FORMAT.format(this._value())}; its absolute value is ${NUMBER_FORMAT.format(Math.abs(this._value()))}.`,
    );
    private readonly _selectLengthCommand = command<'short' | 'long'>((length) => this._length.set(length));
    private readonly _selectWidthCommand = command<SurfaceWidth>((width) => this._width.set(width));
    private readonly _setCustomLabelCommand = command<boolean>((customLabel) => this._customLabel.set(customLabel));
    private readonly _addCommand = command<number>((step) => this._value.update((value) => value + step));
    private readonly _multiplyCommand = command<number>((factor) => this._value.update((value) => value * factor));
    private readonly _resetCommand = command<void>(() => this._value.set(0));

    // #endregion

    // #region Properties

    /**
     * The key figures of the sample report.
     */
    public get metrics(): ReadonlyArray<IMetricSample> {
        return METRIC_SAMPLES;
    }

    /**
     * The selectable widths of the container around the paper.
     */
    public get widths(): ReadonlyArray<SurfaceWidth> {
        return WIDTHS;
    }

    /**
     * The steps the value buttons add.
     */
    public get steps(): ReadonlyArray<number> {
        return STEPS;
    }

    /**
     * The accessible label of the paper when the custom label is on.
     */
    public get customLabelText(): string {
        return CUSTOM_LABEL;
    }

    /**
     * The length of the document on the paper.
     */
    public get length(): Signal<'short' | 'long'> {
        return this._length.asReadonly();
    }

    /**
     * The width of the container around the paper.
     */
    public get width(): Signal<SurfaceWidth> {
        return this._width.asReadonly();
    }

    /**
     * Whether the paper gets a custom accessible label.
     */
    public get customLabel(): Signal<boolean> {
        return this._customLabel.asReadonly();
    }

    /**
     * The value of the third section.
     */
    public get value(): Signal<number> {
        return this._value.asReadonly();
    }

    /**
     * The document on the paper.
     */
    public get document(): Signal<string> {
        return this._document;
    }

    /**
     * Describes the accessible label of the paper.
     */
    public get labelSummary(): Signal<string> {
        return this._labelSummary;
    }

    /**
     * Describes the value of the third section.
     */
    public get valueSummary(): Signal<string> {
        return this._valueSummary;
    }

    /**
     * Chooses the length of the document on the paper.
     */
    public get selectLengthCommand(): Command<'short' | 'long'> {
        return this._selectLengthCommand;
    }

    /**
     * Chooses the width of the container around the paper.
     */
    public get selectWidthCommand(): Command<SurfaceWidth> {
        return this._selectWidthCommand;
    }

    /**
     * Turns the custom accessible label on or off.
     */
    public get setCustomLabelCommand(): Command<boolean> {
        return this._setCustomLabelCommand;
    }

    /**
     * Adds a step to the value of the third section.
     */
    public get addCommand(): Command<number> {
        return this._addCommand;
    }

    /**
     * Multiplies the value of the third section.
     */
    public get multiplyCommand(): Command<number> {
        return this._multiplyCommand;
    }

    /**
     * Resets the value of the third section to zero.
     */
    public get resetCommand(): Command<void> {
        return this._resetCommand;
    }

    // #endregion
}
