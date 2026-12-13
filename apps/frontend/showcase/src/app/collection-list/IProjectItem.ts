/**
 * A project in the sample collection of the showcase.
 */
export interface IProjectItem {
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
     * The lifecycle state of the project.
     */
    readonly status: 'Active' | 'Paused' | 'Archived';

    /**
     * When the project last changed, already formatted for display.
     */
    readonly updated: string;
}
