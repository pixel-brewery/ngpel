// #region Imports

import { createSampleImage } from './createSampleImage';
import type { ISampleImage } from './ISampleImage';
import { SampleShape } from './SampleShape';

// #endregion

/**
 * The generated pictures of the gallery: landscape, portrait and square formats.
 */
export const GALLERY_IMAGES: ReadonlyArray<ISampleImage> = [
    {
        id: 'harbour',
        title: 'Harbour at dawn',
        alt: 'An orange circle on a deep blue background',
        src: createSampleImage('Harbour at dawn', '#1e3a5f', '#f59e0b', SampleShape.Circle),
        width: 1200,
        height: 800,
    },
    {
        id: 'forest',
        title: 'Forest trail',
        alt: 'A light green triangle on a dark green background',
        src: createSampleImage('Forest trail', '#14532d', '#86efac', SampleShape.Triangle, 800, 1200),
        width: 800,
        height: 1200,
    },
    {
        id: 'studio',
        title: 'Studio wall',
        alt: 'A pink square on a purple background',
        src: createSampleImage('Studio wall', '#4c1d95', '#f9a8d4', SampleShape.Square, 1000, 1000),
        width: 1000,
        height: 1000,
    },
    {
        id: 'desert',
        title: 'Desert noon',
        alt: 'A yellow circle on a terracotta background',
        src: createSampleImage('Desert noon', '#9a3412', '#fde047', SampleShape.Circle),
        width: 1200,
        height: 800,
    },
    {
        id: 'glacier',
        title: 'Glacier',
        alt: 'A white triangle on a slate background',
        src: createSampleImage('Glacier', '#334155', '#e0f2fe', SampleShape.Triangle),
        width: 1200,
        height: 800,
    },
];
