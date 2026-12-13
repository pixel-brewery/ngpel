/**
 * The behaviors the sample suggestion sources of the input assistance page can simulate.
 */
export const SuggestionScenario = {
    Answers: 'answers',
    Slow: 'slow',
    Empty: 'empty',
    Fails: 'fails',
} as const;

/**
 * One of the {@link SuggestionScenario} values.
 */
export type SuggestionScenarioValue = (typeof SuggestionScenario)[keyof typeof SuggestionScenario];
