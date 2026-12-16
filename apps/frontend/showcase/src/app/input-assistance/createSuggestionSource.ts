// #region Imports

import type { InputSuggestionSource, ITextSuggestionOption } from '@pixel-brewery/ngpel-ui';
import { SuggestionScenario, type SuggestionScenarioValue } from './SuggestionScenario';

// #endregion

const SLOW_DELAY_IN_MILLISECONDS = 1500;
const FAILURE_DELAY_IN_MILLISECONDS = 400;

/**
 * Creates a sample suggestion source over the given options that answers as the scenario says.
 *
 * @param options - The options the source filters.
 * @param scenario - Whether the source answers, answers slowly, answers with nothing or fails.
 * @returns The suggestion source.
 */
export function createSuggestionSource(options: ReadonlyArray<ITextSuggestionOption>, scenario: SuggestionScenarioValue): InputSuggestionSource {
    switch (scenario) {
        case SuggestionScenario.Empty:
            return () => [];
        case SuggestionScenario.Fails:
            return (_query, signal) =>
                wait(FAILURE_DELAY_IN_MILLISECONDS, signal).then(() => {
                    throw new Error('The sample source is unavailable.');
                });
        case SuggestionScenario.Slow:
            return (query, signal) => wait(SLOW_DELAY_IN_MILLISECONDS, signal).then(() => filterOptions(options, query));
        default:
            return (query) => filterOptions(options, query);
    }
}

/**
 * Keeps the options whose label or description contains the query.
 */
function filterOptions(options: ReadonlyArray<ITextSuggestionOption>, query: string): ReadonlyArray<ITextSuggestionOption> {
    const needle = query.toLocaleLowerCase();
    return options.filter((option) => option.label.toLocaleLowerCase().includes(needle) || option.description?.toLocaleLowerCase().includes(needle));
}

/**
 * Resolves after the delay, or rejects as soon as the request is aborted.
 */
function wait(delayInMilliseconds: number, signal: AbortSignal): Promise<void> {
    return new Promise((resolve, reject) => {
        const timeout = setTimeout(resolve, delayInMilliseconds);
        signal.addEventListener(
            'abort',
            () => {
                clearTimeout(timeout);
                reject(new Error('The request was replaced.'));
            },
            { once: true },
        );
    });
}
