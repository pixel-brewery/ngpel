/**
 * Describes a normalized input level in decibels relative to full scale.
 *
 * @param level The normalized level, from zero to one.
 * @returns The rounded level, for example `-12 dBFS`.
 */
export function decibelsOfLevel(level: number): string {
    return level <= 0.001 ? '-60 dBFS' : `${Math.round(20 * Math.log10(level))} dBFS`;
}
