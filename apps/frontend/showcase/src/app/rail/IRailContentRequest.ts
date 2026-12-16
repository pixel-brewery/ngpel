/**
 * A request of the page to show the content registered under a target key in the rail.
 *
 * @remarks
 * Every request is a new object, so asking for the same target twice activates it twice.
 */
export interface IRailContentRequest {
    readonly target: string;
}
