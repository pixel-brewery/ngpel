/**
 * A project row of the action strip samples.
 */
export interface IStripProject {
    /**
     * The stable key of the project.
     */
    readonly id: number;

    /**
     * The project name.
     */
    readonly name: string;

    /**
     * The person responsible for the project.
     */
    readonly owner: string;

    /**
     * Whether the project is still worked on.
     */
    readonly status: 'Active' | 'Archived';

    /**
     * When the project last changed, already formatted for display.
     */
    readonly updated: string;
}
