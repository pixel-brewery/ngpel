/**
 * A generated sample picture of the image preview demo.
 */
export interface ISampleImage {
    /**
     * The stable key of the picture.
     */
    readonly id: string;

    /**
     * The caption of the picture.
     */
    readonly title: string;

    /**
     * The alternative text of the picture.
     */
    readonly alt: string;

    /**
     * The picture as an SVG data URL, so the demo works offline.
     */
    readonly src: string;

    /**
     * The intrinsic width of the picture in pixels.
     */
    readonly width: number;

    /**
     * The intrinsic height of the picture in pixels.
     */
    readonly height: number;
}
