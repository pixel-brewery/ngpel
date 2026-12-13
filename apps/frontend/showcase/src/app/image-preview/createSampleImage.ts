// #region Imports

import { SampleShape, type SampleShapeValue } from './SampleShape';

// #endregion

/**
 * Draws a deterministic SVG picture (a coloured background, one shape and a label) and returns it as a data URL.
 *
 * @param label - The text written below the shape.
 * @param background - The fill of the background.
 * @param accent - The fill of the shape.
 * @param shape - The shape in the middle of the picture.
 * @param width - The intrinsic width in pixels.
 * @param height - The intrinsic height in pixels.
 * @returns The picture as an `image/svg+xml` data URL.
 */
export function createSampleImage(label: string, background: string, accent: string, shape: SampleShapeValue, width = 1200, height = 800): string {
    const centerX = width / 2;
    const centerY = height * 0.42;
    const size = Math.min(width, height) * 0.28;
    const fontSize = Math.round(Math.min(width, height) * 0.08);
    const figure = drawShape(shape, centerX, centerY, size, accent);
    const svg =
        `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
        `<rect width="${width}" height="${height}" fill="${background}"/>` +
        figure +
        `<text x="${centerX}" y="${height * 0.85}" fill="#ffffff" font-family="sans-serif" font-size="${fontSize}" text-anchor="middle">${label}</text>` +
        '</svg>';
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/**
 * Draws one shape centered on a point.
 */
function drawShape(shape: SampleShapeValue, centerX: number, centerY: number, size: number, fill: string): string {
    switch (shape) {
        case SampleShape.Circle:
            return `<circle cx="${centerX}" cy="${centerY}" r="${size}" fill="${fill}"/>`;
        case SampleShape.Square:
            return `<rect x="${centerX - size}" y="${centerY - size}" width="${size * 2}" height="${size * 2}" rx="${size * 0.15}" fill="${fill}"/>`;
        case SampleShape.Triangle:
            return `<polygon points="${centerX},${centerY - size} ${centerX + size},${centerY + size} ${centerX - size},${centerY + size}" fill="${fill}"/>`;
    }
}
