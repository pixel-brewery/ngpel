/**
 * A project offered by the sample project picker.
 */
export interface IPickerProject {
    /**
     * The stable key of the project.
     */
    readonly id: string;

    /**
     * The project name.
     */
    readonly name: string;

    /**
     * The person responsible for the project.
     */
    readonly owner: string;
}
