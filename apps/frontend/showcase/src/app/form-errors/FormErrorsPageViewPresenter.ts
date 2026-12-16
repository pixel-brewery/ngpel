// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { email, form, maxLength, pattern, required, submit, type FieldTree } from '@angular/forms/signals';
import type { IFocusTargetMarker } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { EMPTY_SHIPPING } from './EMPTY_SHIPPING';
import { FOCUS_FIELDS } from './FOCUS_FIELDS';
import type { IFocusField } from './IFocusField';
import type { IShippingDetails } from './IShippingDetails';
import type { IShippingField } from './IShippingField';
import { SHIPPING_FIELDS } from './SHIPPING_FIELDS';
import { SHIPPING_SAMPLE } from './SHIPPING_SAMPLE';

// #endregion

const BILLING_KEY = 'billing';
const SUMMARY_KEY = 'summary';
const NO_SCROLL = 'none';

type ScrollChoice = ScrollLogicalPosition | typeof NO_SCROLL;

const FALLBACKS: ReadonlyArray<IFocusTargetMarker> = [{ attribute: 'data-focus-target', key: SUMMARY_KEY }];

const SCROLL_OPTIONS: ReadonlyArray<{ readonly value: ScrollChoice; readonly label: string }> = [
    { value: 'center', label: 'Center' },
    { value: 'start', label: 'Start' },
    { value: 'end', label: 'End' },
    { value: NO_SCROLL, label: 'No scroll' },
];

const FOCUS_OPTIONS: ReadonlyArray<{ readonly key: string; readonly label: string }> = [
    ...FOCUS_FIELDS.map((field) => ({ key: field.key, label: field.label })),
    { key: BILLING_KEY, label: 'Billing contact' },
];

/**
 * The state of the form errors page: the shipping form with its save attempts and the focus requests of the review
 * panel.
 */
@Injectable()
export class FormErrorsPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _shippingModel = signal<IShippingDetails>(EMPTY_SHIPPING);
    private readonly _saveCount = signal(0);
    private readonly _lastAttempt = signal<'none' | 'invalid' | 'saved'>('none');
    private readonly _shippingForm: FieldTree<IShippingDetails> = form(
        this._shippingModel,
        (path) => {
            required(path.recipient, { message: 'Enter the name of the recipient.' });
            required(path.email, { message: 'Enter an e-mail address for delivery updates.' });
            email(path.email, { message: 'Enter a valid e-mail address.' });
            required(path.street, { message: 'Enter the street and house number.' });
            required(path.postcode, { message: 'Enter the postcode.' });
            pattern(path.postcode, /^\d{5}$/u, { message: 'Enter a five-digit postcode.' });
            required(path.city, { message: 'Enter the city.' });
            required(path.country, { message: 'Enter the country.' });
            maxLength(path.notes, 200, { message: 'Keep the notes under 200 characters.' });
        },
        {
            submission: {
                action: () => this.save(),
                onInvalid: () => this._lastAttempt.set('invalid'),
            },
        },
    );
    private readonly _saveReport = computed(() => {
        switch (this._lastAttempt()) {
            case 'invalid':
                return 'The form is invalid: the first invalid field was revealed and focused.';
            case 'saved':
                return `The address was saved (${this._saveCount()} ${this._saveCount() === 1 ? 'time' : 'times'}).`;
            default:
                return 'Nothing submitted yet.';
        }
    });
    private readonly _showBilling = signal(false);
    private readonly _selectedKey = signal(BILLING_KEY);
    private readonly _scrollChoice = signal<ScrollChoice>('center');
    private readonly _focusKey = signal<string | null>(null);
    private readonly _focusRequest = signal(0);
    private readonly _scrollBlock = computed(() => {
        const choice = this._scrollChoice();
        return choice === NO_SCROLL ? null : choice;
    });
    private readonly _summary = computed(() => {
        const key = this._focusKey();
        if (!key) {
            return 'No field needs attention.';
        }
        const missing = key === BILLING_KEY && !this._showBilling();
        return missing
            ? `Request #${this._focusRequest()} named "${key}", which is not rendered: focus fell back to this summary.`
            : `Request #${this._focusRequest()} named "${key}".`;
    });
    private readonly _fillShippingCommand = command<boolean>((complete) => this.onExecuteFillShippingCommand(complete));
    private readonly _clearShippingCommand = command<void>(() => this.onExecuteClearShippingCommand());
    private readonly _saveFromToolbarCommand = command<void>(() => this.onExecuteSaveFromToolbarCommand());
    private readonly _selectKeyCommand = command<string>((key) => this._selectedKey.set(key));
    private readonly _selectScrollCommand = command<ScrollChoice>((choice) => this._scrollChoice.set(choice));
    private readonly _setShowBillingCommand = command<boolean>((showBilling) => this._showBilling.set(showBilling));
    private readonly _requestFocusCommand = command<void>(() => this.onExecuteRequestFocusCommand());

    // #endregion

    // #region Properties

    /**
     * The fields of the shipping form in display order.
     */
    public get shippingFields(): ReadonlyArray<IShippingField> {
        return SHIPPING_FIELDS;
    }

    /**
     * The Signal Forms tree of the shipping form; submitting it runs the sample save.
     */
    public get shippingForm(): FieldTree<IShippingDetails> {
        return this._shippingForm;
    }

    /**
     * Describes the last save attempt.
     */
    public get saveReport(): Signal<string> {
        return this._saveReport;
    }

    /**
     * The fields of the review panel.
     */
    public get focusFields(): ReadonlyArray<IFocusField> {
        return FOCUS_FIELDS;
    }

    /**
     * The focus key of the billing contact field.
     */
    public get billingKey(): string {
        return BILLING_KEY;
    }

    /**
     * The markers used when the requested field is not rendered.
     */
    public get fallbacks(): ReadonlyArray<IFocusTargetMarker> {
        return FALLBACKS;
    }

    /**
     * Marked elements that receive focus themselves: the text boxes and the summary line.
     */
    public get selfFocusable(): string {
        return 'mosaik-textbox, [tabindex]';
    }

    /**
     * The selectable scroll alignments.
     */
    public get scrollOptions(): ReadonlyArray<{ readonly value: ScrollChoice; readonly label: string }> {
        return SCROLL_OPTIONS;
    }

    /**
     * The fields the segment offers, the billing contact included even while it is not rendered.
     */
    public get focusOptions(): ReadonlyArray<{ readonly key: string; readonly label: string }> {
        return FOCUS_OPTIONS;
    }

    /**
     * Whether the billing contact field is rendered.
     */
    public get showBilling(): Signal<boolean> {
        return this._showBilling.asReadonly();
    }

    /**
     * The field chosen in the segment.
     */
    public get selectedKey(): Signal<string> {
        return this._selectedKey.asReadonly();
    }

    /**
     * The chosen scroll alignment.
     */
    public get scrollChoice(): Signal<ScrollChoice> {
        return this._scrollChoice.asReadonly();
    }

    /**
     * The key passed to the focus target directive.
     */
    public get focusKey(): Signal<string | null> {
        return this._focusKey.asReadonly();
    }

    /**
     * The monotonic request marker passed to the focus target directive.
     */
    public get focusRequest(): Signal<number> {
        return this._focusRequest.asReadonly();
    }

    /**
     * The scroll alignment passed to the focus target directive.
     */
    public get scrollBlock(): Signal<ScrollLogicalPosition | null> {
        return this._scrollBlock;
    }

    /**
     * The summary line at the top of the review panel.
     */
    public get summary(): Signal<string> {
        return this._summary;
    }

    /**
     * Fills the shipping form with the sample address, without its postcode unless the parameter is `true`.
     */
    public get fillShippingCommand(): Command<boolean> {
        return this._fillShippingCommand;
    }

    /**
     * Empties the shipping form and forgets which fields were touched.
     */
    public get clearShippingCommand(): Command<void> {
        return this._clearShippingCommand;
    }

    /**
     * Submits the shipping form from the toolbar; the trigger directive reveals the first error afterwards.
     */
    public get saveFromToolbarCommand(): Command<void> {
        return this._saveFromToolbarCommand;
    }

    /**
     * Chooses the field a focus request names.
     */
    public get selectKeyCommand(): Command<string> {
        return this._selectKeyCommand;
    }

    /**
     * Chooses the scroll alignment of a focus request.
     */
    public get selectScrollCommand(): Command<ScrollChoice> {
        return this._selectScrollCommand;
    }

    /**
     * Renders or removes the billing contact field.
     */
    public get setShowBillingCommand(): Command<boolean> {
        return this._setShowBillingCommand;
    }

    /**
     * Requests focus for the chosen field.
     */
    public get requestFocusCommand(): Command<void> {
        return this._requestFocusCommand;
    }

    // #endregion

    // #region Methods

    private onExecuteFillShippingCommand(complete: boolean): void {
        this._shippingModel.set(complete ? SHIPPING_SAMPLE : { ...SHIPPING_SAMPLE, postcode: '' });
    }

    private onExecuteClearShippingCommand(): void {
        this._shippingForm().reset(EMPTY_SHIPPING);
        this._lastAttempt.set('none');
    }

    private onExecuteSaveFromToolbarCommand(): void {
        void submit(this._shippingForm, {
            action: () => this.save(),
            onInvalid: () => this._lastAttempt.set('invalid'),
        });
    }

    private onExecuteRequestFocusCommand(): void {
        this._focusKey.set(this._selectedKey());
        this._focusRequest.update((request) => request + 1);
    }

    /**
     * The sample save of a valid shipping form.
     */
    private save(): Promise<undefined> {
        this._saveCount.update((count) => count + 1);
        this._lastAttempt.set('saved');
        return Promise.resolve(undefined);
    }

    // #endregion
}
