// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { email, form, FormRoot, maxLength, pattern, required, submit } from '@angular/forms/signals';
import { FormFieldStateDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/error';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { FormFieldComponent } from '@pixel-brewery/mosaik-elements-angular/components/forms';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { FocusTargetDirective, ScrollToErrorDirective, ScrollToErrorTriggerDirective, type IFocusTargetMarker } from '@pixel-brewery/ngpel-ui';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { EMPTY_SHIPPING } from './EMPTY_SHIPPING';
import { FOCUS_FIELDS } from './FOCUS_FIELDS';
import type { IShippingDetails } from './IShippingDetails';
import { SHIPPING_FIELDS } from './SHIPPING_FIELDS';
import { SHIPPING_SAMPLE } from './SHIPPING_SAMPLE';

// #endregion

const BILLING_KEY = 'billing';
const SUMMARY_KEY = 'summary';
const NO_SCROLL = 'none';

/**
 * The form error navigation directives, one section per use case:
 *
 * - `ngpScrollToError` on a Signal Forms form inside a scroll region, revealed by the form's own submit and by an
 *   `ngpScrollToErrorTrigger` outside the form;
 * - `ngpFocusTarget` moving focus to a field by key, with a fallback marker and every scroll alignment.
 */
@Component({
    selector: 'app-form-errors-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ButtonComponent,
        DemoPageComponent,
        DemoSectionComponent,
        FocusTargetDirective,
        FormFieldComponent,
        FormFieldDirective,
        FormFieldStateDirective,
        FormRoot,
        ScrollToErrorDirective,
        ScrollToErrorTriggerDirective,
        SegmentComponent,
        SegmentItemComponent,
        TextBoxComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Form errors"
            description="Taking people to the field that needs them: the first invalid control of a Signal Forms form after a submit, or any field a host names by key, for example after the server rejected a value."
        >
            <app-demo-section
                heading="1. Reveal the first invalid field"
                description="The shipping form scrolls inside its own region. Submit the form, or save from the toolbar outside it: the invalid fields show their errors and the first one scrolls into view and receives focus. Fill in everything but the postcode to see it jump to the middle."
            >
                <mosaik-button appDemoControls label="Fill in all but the postcode" appearance="outline" (click)="fillShipping(false)" />
                <mosaik-button appDemoControls label="Fill in everything" appearance="outline" (click)="fillShipping(true)" />
                <mosaik-button appDemoControls label="Clear" appearance="plain" (click)="clearShipping()" />
                <form class="flex min-w-0 flex-col gap-4" [formRoot]="shippingForm" [ngpScrollToError]="shippingForm()">
                    <div class="flex h-80 max-w-lg min-w-0 flex-col gap-4 overflow-y-auto p-1">
                        @for (field of shippingFields; track field.key) {
                            <mosaik-form-field [fieldState]="shippingForm[field.key]()">
                                <mosaik-textbox
                                    [formField]="shippingForm[field.key]"
                                    [label]="field.label"
                                    [required]="field.required"
                                    [multiline]="field.multiline"
                                    [multilineRows]="3"
                                />
                            </mosaik-form-field>
                        }
                    </div>
                    <div class="flex min-w-0 flex-wrap items-center gap-3">
                        <mosaik-button type="submit" label="Submit the form" appearance="solid" variant="primary" />
                    </div>
                </form>
                <div class="flex min-w-0 flex-wrap items-center gap-3">
                    <mosaik-text text="Toolbar outside the form:" [readonly]="true" />
                    <mosaik-button
                        label="Save from the toolbar"
                        icon="save"
                        appearance="outline"
                        [ngpScrollToErrorTrigger]="shippingForm()"
                        (click)="saveFromToolbar()"
                    />
                </div>
                <mosaik-text [text]="saveReport()" [readonly]="true" [wrap]="true" />
            </app-demo-section>

            <app-demo-section
                heading="2. Focus a field by key"
                description="Pretend the server rejected a value: choose a field and press Focus. The field shows the message, scrolls into view and receives focus. The billing contact exists only while its switch is on; without it the request falls back to the summary line at the top."
            >
                <mosaik-segment appDemoControls aria-label="Field">
                    @for (option of focusOptions(); track option.key) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.key"
                            [isChecked]="selectedKey() === option.key"
                            (checked)="selectedKey.set(option.key)"
                        />
                    }
                </mosaik-segment>
                <mosaik-segment appDemoControls aria-label="Scroll alignment">
                    @for (option of scrollOptions; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="scrollChoice() === option.value"
                            (checked)="scrollChoice.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Billing contact field"
                    [isChecked]="showBilling()"
                    (checked)="showBilling.set(true)"
                    (unchecked)="showBilling.set(false)"
                />
                <mosaik-button appDemoControls label="Focus" icon="arrow-right" appearance="solid" variant="primary" (click)="requestFocus()" />
                <div
                    class="flex h-80 max-w-lg min-w-0 flex-col gap-4 overflow-y-auto p-1"
                    [ngpFocusTarget]="focusKey()"
                    [ngpFocusTargetRequest]="focusRequest()"
                    [ngpFocusTargetScroll]="scrollBlock()"
                    [ngpFocusTargetFallbacks]="fallbacks"
                    [ngpFocusTargetSelfFocusable]="selfFocusable"
                >
                    <mosaik-text data-focus-target="summary" tabindex="-1" [text]="summary()" [wrap]="true" />
                    @for (field of focusFields; track field.key) {
                        <mosaik-form-field [error]="focusKey() === field.key ? field.serverMessage : ''">
                            <mosaik-textbox [attr.data-focus-target]="field.key" [label]="field.label" [multiline]="field.key === 'description'" />
                        </mosaik-form-field>
                    }
                    @if (showBilling()) {
                        <mosaik-form-field [error]="focusKey() === billingKey ? 'The billing contact needs an e-mail address.' : ''">
                            <mosaik-textbox [attr.data-focus-target]="billingKey" label="Billing contact" />
                        </mosaik-form-field>
                    }
                </div>
            </app-demo-section>
        </app-demo-page>
    `,
})
export class FormErrorsPageComponent {
    // #region Fields

    private readonly _shippingModel = signal<IShippingDetails>(EMPTY_SHIPPING);
    private readonly _saveCount = signal(0);
    private readonly _lastAttempt = signal<'none' | 'invalid' | 'saved'>('none');

    // #endregion

    // #region Properties

    /**
     * The fields of the shipping form in display order.
     */
    protected readonly shippingFields = SHIPPING_FIELDS;

    /**
     * The Signal Forms tree of the shipping form; submitting it runs the sample save.
     */
    protected readonly shippingForm = form(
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

    /**
     * Describes the last save attempt.
     */
    protected readonly saveReport = computed(() => {
        switch (this._lastAttempt()) {
            case 'invalid':
                return 'The form is invalid: the first invalid field was revealed and focused.';
            case 'saved':
                return `The address was saved (${this._saveCount()} ${this._saveCount() === 1 ? 'time' : 'times'}).`;
            default:
                return 'Nothing submitted yet.';
        }
    });

    /**
     * The fields of the review panel.
     */
    protected readonly focusFields = FOCUS_FIELDS;

    /**
     * The focus key of the billing contact field.
     */
    protected readonly billingKey = BILLING_KEY;

    /**
     * The markers used when the requested field is not rendered.
     */
    protected readonly fallbacks: ReadonlyArray<IFocusTargetMarker> = [{ attribute: 'data-focus-target', key: SUMMARY_KEY }];

    /**
     * Marked elements that receive focus themselves: the text boxes and the summary line.
     */
    protected readonly selfFocusable = 'mosaik-textbox, [tabindex]';

    /**
     * The selectable scroll alignments.
     */
    protected readonly scrollOptions: ReadonlyArray<{ readonly value: ScrollLogicalPosition | typeof NO_SCROLL; readonly label: string }> = [
        { value: 'center', label: 'Center' },
        { value: 'start', label: 'Start' },
        { value: 'end', label: 'End' },
        { value: NO_SCROLL, label: 'No scroll' },
    ];

    /**
     * Whether the billing contact field is rendered.
     */
    protected readonly showBilling = signal(false);

    /**
     * The field chosen in the segment.
     */
    protected readonly selectedKey = signal(BILLING_KEY);

    /**
     * The chosen scroll alignment.
     */
    protected readonly scrollChoice = signal<ScrollLogicalPosition | typeof NO_SCROLL>('center');

    /**
     * The key passed to the focus target directive.
     */
    protected readonly focusKey = signal<string | null>(null);

    /**
     * The monotonic request marker passed to the focus target directive.
     */
    protected readonly focusRequest = signal(0);

    /**
     * The fields the segment offers, the billing contact included even while it is not rendered.
     */
    protected readonly focusOptions = computed(() => [
        ...FOCUS_FIELDS.map((field) => ({ key: field.key, label: field.label })),
        { key: BILLING_KEY, label: 'Billing contact' },
    ]);

    /**
     * The scroll alignment passed to the focus target directive.
     */
    protected readonly scrollBlock = computed(() => {
        const choice = this.scrollChoice();
        return choice === NO_SCROLL ? null : choice;
    });

    /**
     * The summary line at the top of the review panel.
     */
    protected readonly summary = computed(() => {
        const key = this.focusKey();
        if (!key) {
            return 'No field needs attention.';
        }
        const missing = key === BILLING_KEY && !this.showBilling();
        return missing
            ? `Request #${this.focusRequest()} named "${key}", which is not rendered: focus fell back to this summary.`
            : `Request #${this.focusRequest()} named "${key}".`;
    });

    // #endregion

    // #region Methods

    /**
     * Fills the shipping form with the sample address, optionally without its postcode.
     */
    protected fillShipping(complete: boolean): void {
        this._shippingModel.set(complete ? SHIPPING_SAMPLE : { ...SHIPPING_SAMPLE, postcode: '' });
    }

    /**
     * Empties the shipping form and forgets which fields were touched.
     */
    protected clearShipping(): void {
        this.shippingForm().reset(EMPTY_SHIPPING);
        this._lastAttempt.set('none');
    }

    /**
     * Submits the shipping form from the toolbar; the trigger directive reveals the first error afterwards.
     */
    protected saveFromToolbar(): void {
        void submit(this.shippingForm, {
            action: () => this.save(),
            onInvalid: () => this._lastAttempt.set('invalid'),
        });
    }

    /**
     * Requests focus for the chosen field.
     */
    protected requestFocus(): void {
        this.focusKey.set(this.selectedKey());
        this.focusRequest.update((request) => request + 1);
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
