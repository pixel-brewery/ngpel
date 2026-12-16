/**
 * One simulated AI request of the AI rail page.
 */
export interface IRailRequest {
    // #region Properties

    /** The rail that issued the request. */
    readonly rail: 'inline' | 'drawer';

    /** The text the simulated answer is built from. */
    readonly answer: string;

    // #endregion
}
