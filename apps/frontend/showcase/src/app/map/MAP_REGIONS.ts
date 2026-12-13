// #region Imports

import type { IMapRegion } from './IMapRegion';

// #endregion

/**
 * The regions the map demo can frame.
 */
export const MAP_REGIONS: ReadonlyArray<IMapRegion> = [
    { id: 'london', label: 'London', center: { lat: 51.5074, lng: -0.1278 }, zoom: 11, bounds: { north: 51.69, south: 51.28, east: 0.34, west: -0.51 } },
    { id: 'berlin', label: 'Berlin', center: { lat: 52.52, lng: 13.405 }, zoom: 11, bounds: { north: 52.68, south: 52.34, east: 13.76, west: 13.09 } },
    { id: 'europe', label: 'Europe', center: { lat: 50.1, lng: 9.7 }, zoom: 4, bounds: { north: 71.2, south: 34.8, east: 40.2, west: -25 } },
];
