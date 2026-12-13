// #region Imports

import {
    ChangeDetectionStrategy,
    Component,
    computed,
    contentChildren,
    effect,
    inject,
    input,
    signal,
    type InputSignal,
    type Signal,
    type WritableSignal,
} from '@angular/core';
import {
    AnimateDirective,
    BadgeComponent,
    BannerComponent,
    ButtonComponent,
    CompoundButtonComponent,
    IconNameDirective,
    PromptBoxComponent,
    PromptBoxVoiceRecorderToolComponent,
    SectionComponent,
    SectionContentComponent,
    SectionHeaderComponent,
    SelectComponent,
    SelectItemComponent,
    SkeletonComponent,
    TextComponent,
} from '@pixel-brewery/mosaik-elements-angular';
import { TypewriterDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/typewriter';
import type { IPromptBoxSubmittedEventDetail } from '@pixel-brewery/mosaik-elements-foundation';
import { AiRailComponentIntl, provideAiRailComponentIntl } from './AiRailComponentIntl';
import { VoiceRecorderDirective } from '../../directives/voice-recorder/VoiceRecorderDirective';
import { resolveMosaikSelectionValue } from '../../events/resolveMosaikSelectionValue';
import { AiRailChoiceComponent } from './AiRailChoiceComponent';
import type { AiRailBadgeVariant } from './AiRailBadgeVariant';
import { AiRailChoiceType } from './AiRailChoiceType';
import { AiRailSection, type AiRailSection as AiRailSectionValue } from './AiRailSection';
import { mapAiRailPromptSubmittedEvent } from './mapAiRailPromptSubmittedEvent';

// #endregion

/**
 * Renders a declaratively configured, inline AI interaction inside a drawer rail.
 *
 * Its prompt box dictates through {@link VoiceRecorderDirective}, so the application provides the
 * audio recorder and the input devices of `ngpel-core`: `provideAudioRecorder(...)` with a
 * transcriber, and `provideAudioInputDevices()`.
 *
 * @public
 */
@Component({
    selector: 'ngp-ai-rail',
    imports: [
        AnimateDirective,
        BadgeComponent,
        BannerComponent,
        ButtonComponent,
        CompoundButtonComponent,
        SectionComponent,
        SectionContentComponent,
        SectionHeaderComponent,
        IconNameDirective,
        PromptBoxComponent,
        PromptBoxVoiceRecorderToolComponent,
        SelectComponent,
        SelectItemComponent,
        SkeletonComponent,
        TextComponent,
        TypewriterDirective,
        VoiceRecorderDirective,
    ],
    template: `
        <div class="flex min-h-0 flex-col gap-4">
            @if (section() === sections.CHOICES) {
                <div class="flex flex-col gap-4" [mosaikAnimate]="'fadeSlideInRight'" [mosaikAnimateOptions]="{ duration: 240 }">
                    <mosaik-section>
                        <mosaik-section-header [header]="header()" [description]="description()" />
                        <mosaik-section-content>
                            <div class="flex flex-col gap-3">
                                @for (choice of choices(); track choice.key()) {
                                    <mosaik-compound-button
                                        [attr.test-id]="choice.testId() || null"
                                        [label]="choice.label()"
                                        [subLabel]="choice.description()"
                                        [iconName]="choice.icon()"
                                        [isNavigation]="true"
                                        [appearance]="'solid'"
                                        [horizontalContentAlignment]="'left'"
                                        [disabled]="!canExecuteChoice(choice)"
                                        (click)="onSelectChoice($event, choice)"
                                    />
                                }
                            </div>

                            <section class="flex flex-col gap-2" [attr.aria-label]="explanationTitle()">
                                <mosaik-text class="font-semibold" [text]="explanationTitle()" [wrap]="true" [readonly]="true" />
                                <ul class="list-disc space-y-2 pl-5">
                                    @for (item of explanationItems(); track item) {
                                        <li>
                                            <mosaik-text class="text-sm" [text]="item" [wrap]="true" [readonly]="true" />
                                        </li>
                                    }
                                </ul>
                            </section>
                        </mosaik-section-content>
                    </mosaik-section>
                </div>
            } @else if (section() === sections.CONFIGURATION) {
                @if (activeChoice(); as choice) {
                    <div class="flex flex-col gap-4" [mosaikAnimate]="'fadeSlideInRight'" [mosaikAnimateOptions]="{ duration: 240 }">
                        <mosaik-section>
                            <mosaik-button class="self-start" [label]="backLabel()" [iconName]="'arrow-left'" [appearance]="'plain'" (click)="onBack($event)" />
                            <mosaik-section-header [header]="choice.label()" [description]="choice.description()" />
                            <mosaik-section-content>
                                <div class="flex flex-col gap-3">
                                    @for (field of choice.configurationFields(); track field.key) {
                                        <mosaik-select
                                            class="w-full"
                                            [attr.test-id]="field.testId || null"
                                            [value]="configurationValues()[field.key]"
                                            [label]="field.label"
                                            [variant]="'primary'"
                                            [disabled]="loading() || !canExecuteChoice(choice) || (field.disabled ?? false)"
                                            [showFilter]="field.showFilter ?? true"
                                            (selectionChanged)="changeConfigurationValue(field.key, $event)"
                                        >
                                            @for (option of field.options; track option.value) {
                                                <mosaik-select-item [value]="option.value" [label]="option.label" />
                                            }
                                        </mosaik-select>
                                        @if (choice.configurationSwapFields()?.[0] === field.key) {
                                            <mosaik-button
                                                [attr.test-id]="choice.testId() ? choice.testId() + '-swap' : null"
                                                appearance="plain"
                                                iconName="reset"
                                                [label]="choice.configurationSwapLabel()"
                                                [disabled]="!canSwapConfiguration()"
                                                (click)="onSwapConfiguration($event)"
                                            />
                                        }
                                    }
                                </div>
                                <mosaik-button
                                    [attr.test-id]="choice.testId() ? choice.testId() + '-submit' : null"
                                    [label]="choice.configurationSubmitLabel()"
                                    [iconName]="choice.icon()"
                                    [appearance]="'solid'"
                                    [variant]="'highlight'"
                                    [disabled]="!canSubmitConfiguration()"
                                    (click)="onSubmitConfiguration($event)"
                                />
                            </mosaik-section-content>
                        </mosaik-section>
                    </div>
                }
            } @else if (section() === sections.PROMPT) {
                @if (activeChoice(); as choice) {
                    <div class="flex flex-col gap-4" [mosaikAnimate]="'fadeSlideInRight'" [mosaikAnimateOptions]="{ duration: 240 }">
                        <mosaik-section>
                            <mosaik-button class="self-start" [label]="backLabel()" [iconName]="'arrow-left'" [appearance]="'plain'" (click)="onBack($event)" />
                            <mosaik-section-header [header]="choice.label()" [description]="choice.description()" />
                            <mosaik-section-content>
                                <mosaik-prompt-box
                                    [attr.test-id]="choice.testId() ? choice.testId() + '-prompt' : null"
                                    [appearance]="'outline'"
                                    [placeholder]="choice.promptPlaceholder()"
                                    [minRows]="5"
                                    [maxRows]="12"
                                    [minlength]="choice.minimumPromptLength()"
                                    [maxlength]="choice.maximumPromptLength()"
                                    [required]="choice.minimumPromptLength() > 0"
                                    [showSubmitButton]="true"
                                    [submitOnEnter]="false"
                                    [autofocus]="true"
                                    [variant]="'highlight'"
                                    (promptSubmitted)="onSubmitPrompt($event)"
                                >
                                    <mosaik-prompt-box-voice-recorder-tool ngpVoiceRecorder />
                                </mosaik-prompt-box>
                            </mosaik-section-content>
                        </mosaik-section>
                    </div>
                }
            } @else if (section() === sections.BUSY) {
                <div class="flex flex-col gap-4" [mosaikAnimate]="'fadeSlideInRight'" [mosaikAnimateOptions]="{ duration: 240 }">
                    <mosaik-section>
                        <mosaik-section-header [header]="activeChoice()?.label() ?? header()" [description]="activeChoice()?.description() ?? description()" />
                        <mosaik-section-content>
                            <div class="flex flex-col gap-4" role="status" aria-busy="true" [attr.aria-label]="loadingLabel() || null">
                                <div class="flex flex-col gap-2">
                                    <mosaik-skeleton [height]="'20px'" [width]="'42%'" [shimmer]="true" />
                                    <mosaik-skeleton [height]="'64px'" [width]="'100%'" [shimmer]="true" />
                                    <mosaik-skeleton [height]="'48px'" [width]="'100%'" [shimmer]="true" />
                                </div>
                                <mosaik-text
                                    [mosaikTypewriter]="waitingPrompts()"
                                    [typingSpeed]="80"
                                    [holdDuration]="60000"
                                    [formatter]="'richtext'"
                                    [wrap]="true"
                                    [readonly]="true"
                                />
                            </div>
                        </mosaik-section-content>
                    </mosaik-section>
                </div>
            } @else {
                <div class="flex flex-col gap-4" [mosaikAnimate]="'fadeSlideInRight'" [mosaikAnimateOptions]="{ duration: 240 }">
                    <mosaik-section>
                        <mosaik-button
                            class="self-start"
                            [label]="backLabel()"
                            [iconName]="'arrow-left'"
                            [appearance]="'plain'"
                            [size]="'small'"
                            (click)="onBack($event)"
                        />
                        <mosaik-section-header [header]="activeChoice()?.label() ?? header()" [description]="activeChoice()?.description() ?? description()" />
                        <mosaik-section-content>
                            @if (hasResult()) {
                                <div class="flex flex-col gap-4">
                                    <div class="flex flex-wrap items-center gap-2">
                                        @if (statusLabel()) {
                                            <mosaik-badge [label]="statusLabel()" [appearance]="'soft'" [variant]="statusVariant()" />
                                        }
                                        @if (sourceLabel()) {
                                            <mosaik-badge [label]="sourceLabel()" [appearance]="'soft'" [variant]="'neutral'" />
                                        }
                                        <ng-content select="[ngpAiRailSummary]" />
                                    </div>

                                    @if (isOutdated() && outdatedText()) {
                                        <mosaik-banner
                                            [attr.test-id]="outdatedTestId() || null"
                                            [isOpen]="true"
                                            [appearance]="'soft'"
                                            [variant]="'warning'"
                                            [icon]="'warning'"
                                            [iconSize]="'small'"
                                            [header]="outdatedText()"
                                        />
                                    }
                                    @if (isFallback() && fallbackText()) {
                                        <mosaik-banner
                                            [isOpen]="true"
                                            [appearance]="'soft'"
                                            [variant]="'info'"
                                            [icon]="'info'"
                                            [iconSize]="'small'"
                                            [header]="fallbackText()"
                                        />
                                    }
                                    @if (isPartial() && partialText()) {
                                        <mosaik-banner
                                            [isOpen]="true"
                                            [appearance]="'soft'"
                                            [variant]="'warning'"
                                            [icon]="'warning'"
                                            [iconSize]="'small'"
                                            [header]="partialText()"
                                        />
                                    }

                                    <ng-content select="[ngpAiRailResult]" />
                                </div>
                            } @else {
                                <div class="rounded-sm border border-dashed border-(--mosaik-scheme-highlight) p-4">
                                    <mosaik-text class="text-sm" [wrap]="true" [readonly]="true" [text]="emptyText()" />
                                </div>
                            }
                        </mosaik-section-content>
                    </mosaik-section>
                </div>
            }

            <ng-content select="ngp-ai-rail-choice" />
        </div>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [
        provideAiRailComponentIntl({
            backLabel: 'loc.aiRail.backLabel',
        }),
    ],
})
export class AiRailComponent {
    // #region Fields

    private readonly _intl: AiRailComponentIntl = inject(AiRailComponentIntl, { optional: true }) ?? new AiRailComponentIntl();
    private readonly _activeChoice: WritableSignal<AiRailChoiceComponent | null> = signal<AiRailChoiceComponent | null>(null);
    private readonly _configurationValues: WritableSignal<Readonly<Record<string, string>>> = signal({});
    private readonly _requestPending: WritableSignal<boolean> = signal(false);
    private readonly _section: WritableSignal<AiRailSectionValue> = signal<AiRailSectionValue>(AiRailSection.CHOICES);

    // #endregion

    // #region Ctor

    /**
     * Constructs a new AI rail and synchronizes requests with its busy and result sections.
     *
     * @public
     */
    public constructor() {
        effect(() => {
            if (!this._requestPending()) {
                return;
            }

            if (this.loading()) {
                this._section.set(AiRailSection.BUSY);
                return;
            }

            this._requestPending.set(false);
            if (this.hasResult() || this.emptyText()) {
                this._section.set(AiRailSection.RESULT);
                return;
            }

            this._section.set(
                this._activeChoice()?.type() === AiRailChoiceType.PROMPT
                    ? AiRailSection.PROMPT
                    : this._activeChoice()?.type() === AiRailChoiceType.CONFIGURATION
                      ? AiRailSection.CONFIGURATION
                      : AiRailSection.CHOICES,
            );
        });
    }

    // #endregion

    // #region Properties

    /**
     * Choice section headline.
     *
     * @public
     * @readonly
     */
    public readonly header: InputSignal<string> = input.required<string>();

    /**
     * Choice section description.
     *
     * @public
     * @readonly
     */
    public readonly description: InputSignal<string> = input.required<string>();

    /**
     * Heading for the contextual explanation shown below the available choices.
     *
     * @public
     * @readonly
     */
    public readonly explanationTitle: InputSignal<string> = input.required<string>();

    /**
     * Context-specific explanation points for the AI interaction.
     *
     * @public
     * @readonly
     */
    public readonly explanationItems: InputSignal<ReadonlyArray<string>> = input.required<ReadonlyArray<string>>();

    /**
     * Label of the inline back action.
     *
     * @public
     * @readonly
     */
    public readonly backLabel: InputSignal<string> = input(this._intl.backLabel);

    /**
     * Indicates whether the feature-owned AI operation is running.
     *
     * @public
     * @readonly
     */
    public readonly loading: InputSignal<boolean> = input(false);

    /**
     * Accessible label for the busy section.
     *
     * @public
     * @readonly
     */
    public readonly loadingLabel: InputSignal<string> = input('');

    /**
     * Typewriter messages displayed while waiting.
     *
     * @public
     * @readonly
     */
    public readonly waitingPrompts: InputSignal<ReadonlyArray<string>> = input<ReadonlyArray<string>>([]);

    /**
     * Indicates whether projected result content is available.
     *
     * @public
     * @readonly
     */
    public readonly hasResult: InputSignal<boolean> = input(false);

    /**
     * Result status label.
     *
     * @public
     * @readonly
     */
    public readonly statusLabel: InputSignal<string> = input('');

    /**
     * Result status appearance.
     *
     * @public
     * @readonly
     */
    public readonly statusVariant: InputSignal<AiRailBadgeVariant> = input<AiRailBadgeVariant>('neutral');

    /**
     * Result source label.
     *
     * @public
     * @readonly
     */
    public readonly sourceLabel: InputSignal<string> = input('');

    /**
     * Indicates whether the result no longer matches the current form state.
     *
     * @public
     * @readonly
     */
    public readonly isOutdated: InputSignal<boolean> = input(false);

    /**
     * Text displayed for an outdated result.
     *
     * @public
     * @readonly
     */
    public readonly outdatedText: InputSignal<string> = input('');

    /** Test identifier applied to the outdated-result notice. */
    public readonly outdatedTestId = input('');

    /**
     * Indicates whether the result was produced by a fallback strategy.
     *
     * @public
     * @readonly
     */
    public readonly isFallback: InputSignal<boolean> = input(false);

    /**
     * Text displayed for a fallback result.
     *
     * @public
     * @readonly
     */
    public readonly fallbackText: InputSignal<string> = input('');

    /**
     * Indicates whether only a partial result is available.
     *
     * @public
     * @readonly
     */
    public readonly isPartial: InputSignal<boolean> = input(false);

    /**
     * Text displayed for a partial result.
     *
     * @public
     * @readonly
     */
    public readonly partialText: InputSignal<string> = input('');

    /**
     * Message shown when a completed operation has no result. With a message, a request that ends
     * without a result opens the result section with it; without one, the rail returns to the
     * section the request started from.
     *
     * @public
     * @readonly
     */
    public readonly emptyText: InputSignal<string> = input('');

    /**
     * Declaratively supplied headless choices.
     *
     * @protected
     * @readonly
     */
    protected readonly choices: Signal<ReadonlyArray<AiRailChoiceComponent>> = contentChildren(AiRailChoiceComponent);

    /**
     * Currently selected prompt choice.
     *
     * @protected
     * @readonly
     */
    protected readonly activeChoice: Signal<AiRailChoiceComponent | null> = this._activeChoice.asReadonly();

    /** Current configurable choice values. */
    protected readonly configurationValues: Signal<Readonly<Record<string, string>>> = this._configurationValues.asReadonly();

    /**
     * Current inline rail section.
     *
     * @protected
     * @readonly
     */
    protected readonly section: Signal<AiRailSectionValue> = this._section.asReadonly();

    /**
     * Exposes section constants to the component template.
     *
     * @protected
     * @readonly
     */
    protected readonly sections: typeof AiRailSection = AiRailSection;

    /**
     * Whether the active configurable choice has a complete, valid selection that may be submitted.
     *
     * @protected
     * @readonly
     */
    protected readonly canSubmitConfiguration: Signal<boolean> = computed(() => {
        const choice = this.editableConfigurationChoice();
        if (!choice) {
            return false;
        }

        const values = this._configurationValues();
        const swapFields = choice.configurationSwapFields();
        const hasValidValues = choice.configurationFields().every((field) => {
            const value = values[field.key];
            return Boolean(value) && field.options.some((option) => option.value === value);
        });
        if (!hasValidValues || !choice.configurationRequireDistinctSwapValues()) {
            return hasValidValues;
        }

        return (
            swapFields !== null &&
            swapFields.every((key) => choice.configurationFields().some((field) => field.key === key)) &&
            values[swapFields[0]] !== values[swapFields[1]]
        );
    });

    /**
     * Whether the configured exchange pair can currently swap its values.
     *
     * @protected
     * @readonly
     */
    protected readonly canSwapConfiguration: Signal<boolean> = computed(() => this.swappedValues() !== null);

    // #endregion

    // #region Methods

    /**
     * Returns whether the feature currently accepts one choice.
     *
     * @protected
     * @param choice - The declarative choice to check.
     * @returns `true` unless the choice is disabled.
     */
    protected canExecuteChoice(choice: AiRailChoiceComponent): boolean {
        return !choice.disabled();
    }

    /**
     * Selects a declarative choice from its button.
     *
     * @protected
     * @param event - The click on the choice button.
     * @param choice - The selected choice.
     */
    protected onSelectChoice(event: Event, choice: AiRailChoiceComponent): void {
        this.consume(event);
        this.selectChoice(choice);
    }

    /**
     * Submits the active free-text prompt from the Prompt Box.
     *
     * @protected
     * @param detail - The detail of the Prompt Box `promptSubmitted` event, which does not bubble.
     */
    protected onSubmitPrompt(detail: IPromptBoxSubmittedEventDetail): void {
        this.submitPrompt(mapAiRailPromptSubmittedEvent(detail));
    }

    /**
     * Submits the active configurable choice.
     *
     * @protected
     * @param event - The click on the submit button.
     */
    protected onSubmitConfiguration(event: Event): void {
        this.consume(event);
        this.submitConfiguration();
    }

    /**
     * Exchanges compatible values without changing the other configuration fields.
     *
     * @protected
     * @param event - The click on the swap button.
     */
    protected onSwapConfiguration(event: Event): void {
        this.consume(event);
        const swapped = this.swappedValues();
        if (swapped) {
            this._configurationValues.set(swapped);
        }
    }

    /**
     * Returns to the declarative choice list.
     *
     * @protected
     * @param event - The click on the back button.
     */
    protected onBack(event: Event): void {
        this.consume(event);
        this.showChoices();
    }

    /** Updates one configurable choice value from a Mosaik selection event. */
    protected changeConfigurationValue(key: string, event: unknown): void {
        const field = this.editableConfigurationChoice()
            ?.configurationFields()
            .find((candidate) => candidate.key === key);
        const value = resolveMosaikSelectionValue(event);
        if (!field || field.disabled || !value || !field.options.some((option) => option.value === value)) {
            return;
        }
        this._configurationValues.update((current) => ({ ...current, [key]: value }));
    }

    private editableConfigurationChoice(): AiRailChoiceComponent | null {
        const choice = this._activeChoice();
        return choice?.type() === AiRailChoiceType.CONFIGURATION &&
            this._section() === AiRailSection.CONFIGURATION &&
            !this.loading() &&
            !this._requestPending() &&
            this.canExecuteChoice(choice)
            ? choice
            : null;
    }

    private selectChoice(choice: AiRailChoiceComponent): void {
        if (this.loading() || this._requestPending() || !this.canExecuteChoice(choice)) {
            return;
        }
        this._activeChoice.set(choice);
        if (choice.type() === AiRailChoiceType.PROMPT) {
            this._section.set(AiRailSection.PROMPT);
            return;
        }
        if (choice.type() === AiRailChoiceType.CONFIGURATION) {
            this._configurationValues.set(Object.fromEntries(choice.configurationFields().map((field) => [field.key, field.value])));
            this._section.set(AiRailSection.CONFIGURATION);
            return;
        }

        this.executeChoice(choice, '');
    }

    private submitPrompt(prompt: string): void {
        const normalizedPrompt = prompt.trim();
        const choice = this._activeChoice();
        if (!choice || normalizedPrompt.length < choice.minimumPromptLength() || normalizedPrompt.length > choice.maximumPromptLength()) {
            return;
        }

        this.executeChoice(choice, normalizedPrompt);
    }

    private executeChoice(choice: AiRailChoiceComponent, prompt: string): void {
        if (!this.canExecuteChoice(choice) || this.loading() || this._requestPending()) {
            return;
        }

        this._requestPending.set(true);
        this._section.set(AiRailSection.BUSY);
        choice.execute.emit(prompt);
    }

    private submitConfiguration(): void {
        const choice = this._activeChoice();
        if (!choice || !this.canSubmitConfiguration()) {
            return;
        }
        this._requestPending.set(true);
        this._section.set(AiRailSection.BUSY);
        choice.configurationExecute.emit(this._configurationValues());
    }

    /** Keeps a handled rail interaction from triggering default behavior or reaching enclosing hosts. */
    private consume(event: Event): void {
        event.preventDefault();
        event.stopPropagation();
    }

    private swappedValues(): Readonly<Record<string, string>> | null {
        const choice = this.editableConfigurationChoice();
        const pair = choice?.configurationSwapFields();
        if (!choice || !pair || pair[0] === pair[1]) {
            return null;
        }
        const fields = choice.configurationFields();
        const left = fields.find((field) => field.key === pair[0]);
        const right = fields.find((field) => field.key === pair[1]);
        const values = this._configurationValues();
        const leftValue = values[pair[0]];
        const rightValue = values[pair[1]];
        if (
            !left ||
            !right ||
            left.disabled ||
            right.disabled ||
            leftValue === undefined ||
            rightValue === undefined ||
            leftValue === rightValue ||
            ![left, right].every((field) => [leftValue, rightValue].every((value) => field.options.some((option) => option.value === value)))
        ) {
            return null;
        }
        return { ...values, [left.key]: rightValue, [right.key]: leftValue };
    }

    private showChoices(): void {
        if (this.loading()) {
            return;
        }

        this._requestPending.set(false);
        this._activeChoice.set(null);
        this._configurationValues.set({});
        this._section.set(AiRailSection.CHOICES);
    }

    // #endregion
}
