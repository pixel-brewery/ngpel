/**
 * How the map script loader of the map demo answers.
 */
export const MapScenario = {
    /**
     * The real loader runs: without a configured API key it fails with a configuration error.
     */
    MissingKey: 'missing-key',

    /**
     * The script never finishes loading, so the map keeps its loading placeholder.
     */
    Loading: 'loading',

    /**
     * The script fails to load, as it does without a network connection.
     */
    NetworkFailure: 'network-failure',
} as const;

/**
 * One answer of the map script loader of the map demo.
 */
export type MapScenarioValue = (typeof MapScenario)[keyof typeof MapScenario];
