// #region Imports

import { createSampleImage } from './createSampleImage';
import type { ISampleImage } from './ISampleImage';
import { SampleShape } from './SampleShape';

// #endregion

/**
 * The generated profile pictures of the avatar examples, keyed by the person they belong to.
 */
export const PORTRAIT_IMAGES: ReadonlyArray<ISampleImage> = [
    {
        id: 'Ada Lovelace',
        title: 'Ada Lovelace',
        alt: 'Profile picture of Ada Lovelace',
        src: createSampleImage('AL', '#0f766e', '#99f6e4', SampleShape.Circle, 600, 600),
        width: 600,
        height: 600,
    },
    {
        id: 'Grace Hopper',
        title: 'Grace Hopper',
        alt: 'Profile picture of Grace Hopper',
        src: createSampleImage('GH', '#1d4ed8', '#bfdbfe', SampleShape.Square, 600, 600),
        width: 600,
        height: 600,
    },
    {
        id: 'Alan Turing',
        title: 'Alan Turing',
        alt: 'Profile picture of Alan Turing',
        src: createSampleImage('AT', '#b45309', '#fde68a', SampleShape.Triangle, 600, 600),
        width: 600,
        height: 600,
    },
];
