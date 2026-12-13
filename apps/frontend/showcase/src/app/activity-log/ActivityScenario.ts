/**
 * The behaviors the sample data source of the activity log page can simulate.
 */
export const ActivityScenario = {
    Loaded: 'loaded',
    Loading: 'loading',
    Empty: 'empty',
    Failed: 'failed',
} as const;

/**
 * One of the {@link ActivityScenario} values.
 */
export type ActivityScenarioValue = (typeof ActivityScenario)[keyof typeof ActivityScenario];
