/**
 * The shapes a generated sample picture can show.
 */
export const SampleShape = {
    Circle: 'circle',
    Square: 'square',
    Triangle: 'triangle',
} as const;

/**
 * One shape of a generated sample picture.
 */
export type SampleShapeValue = (typeof SampleShape)[keyof typeof SampleShape];
