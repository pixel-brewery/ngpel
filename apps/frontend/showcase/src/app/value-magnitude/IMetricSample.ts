/**
 * A key figure of the value magnitude demo.
 */
export interface IMetricSample {
    /**
     * The stable key of the figure.
     */
    readonly id: string;

    /**
     * What the figure counts.
     */
    readonly label: string;

    /**
     * The value of the figure; its magnitude decides the text size.
     */
    readonly value: number;
}
