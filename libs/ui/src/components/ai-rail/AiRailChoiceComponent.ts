// #region Imports

import { ChangeDetectionStrategy, Component, input, output, type InputSignal, type OutputEmitterRef } from '@angular/core';
import { AiRailChoiceType, type AiRailChoiceType as AiRailChoiceTypeValue } from './AiRailChoiceType';
import type { IAiRailChoiceConfigurationField } from './IAiRailChoiceConfigurationField';

// #endregion

/**
 * Declares one headless interaction choice consumed and rendered by an AI rail.
 *
 * @public
 */
@Component({
    selector: 'ngp-ai-rail-choice',
    template: '',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AiRailChoiceComponent {
    // #region Properties

    /**
     * Stable identifier of the choice.
     *
     * @public
     * @readonly
     */
    public readonly key: InputSignal<string> = input.required<string>();

    /** Stable browser-automation contract for the rendered choice. */
    public readonly testId: InputSignal<string> = input('');

    /**
     * Determines whether the choice requests a prompt before execution.
     *
     * @public
     * @readonly
     */
    public readonly type: InputSignal<AiRailChoiceTypeValue> = input<AiRailChoiceTypeValue>(AiRailChoiceType.PROMPT);

    /**
     * Primary choice label.
     *
     * @public
     * @readonly
     */
    public readonly label: InputSignal<string> = input.required<string>();

    /**
     * Supporting choice description.
     *
     * @public
     * @readonly
     */
    public readonly description: InputSignal<string> = input.required<string>();

    /**
     * Mosaik icon name rendered for the choice.
     *
     * @public
     * @readonly
     */
    public readonly icon: InputSignal<string> = input('sparkle');

    /**
     * Placeholder displayed when the choice opens the prompt section.
     *
     * @public
     * @readonly
     */
    public readonly promptPlaceholder: InputSignal<string> = input('');

    /**
     * Minimum trimmed prompt length required before execution.
     *
     * @public
     * @readonly
     */
    public readonly minimumPromptLength: InputSignal<number> = input(3);

    /**
     * Maximum prompt length accepted by the feature contract.
     *
     * @public
     * @readonly
     */
    public readonly maximumPromptLength: InputSignal<number> = input(10_000);

    /** Select fields rendered before a configurable choice executes. */
    public readonly configurationFields: InputSignal<ReadonlyArray<IAiRailChoiceConfigurationField>> = input<ReadonlyArray<IAiRailChoiceConfigurationField>>(
        [],
    );

    /** Label of the configurable choice submit action. */
    public readonly configurationSubmitLabel: InputSignal<string> = input('Run');

    /** Pair of configuration fields whose values the user can exchange. */
    public readonly configurationSwapFields = input<readonly [string, string] | null>(null);

    /** Requires the two exchange fields to have different values before submission. */
    public readonly configurationRequireDistinctSwapValues = input(false);

    /** Accessible label for the exchange action. */
    public readonly configurationSwapLabel = input('Swap values');

    /**
     * Whether the feature currently refuses this choice; the rail disables it and does not run it.
     *
     * @public
     * @readonly
     */
    public readonly disabled: InputSignal<boolean> = input(false);

    /**
     * Emits the normalized prompt when the rail runs a prompt or action choice; action choices emit an empty prompt.
     *
     * @public
     * @readonly
     */
    public readonly execute: OutputEmitterRef<string> = output<string>();

    /**
     * Emits the selected configuration values when the rail runs a configurable choice.
     *
     * @public
     * @readonly
     */
    public readonly configurationExecute: OutputEmitterRef<Readonly<Record<string, string>>> = output<Readonly<Record<string, string>>>();

    // #endregion
}
