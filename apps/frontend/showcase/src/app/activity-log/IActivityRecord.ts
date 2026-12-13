/**
 * A recorded change in the sample activity of the showcase.
 */
export interface IActivityRecord {
    /**
     * The stable key of the record.
     */
    readonly id: number;

    /**
     * The person who made the change.
     */
    readonly actor: string;

    /**
     * What the person did.
     */
    readonly action: string;

    /**
     * When it happened, already formatted for display.
     */
    readonly occurredAt: string;
}
