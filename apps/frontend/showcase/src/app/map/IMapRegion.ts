/**
 * A region the map demo can frame.
 */
export interface IMapRegion {
    /**
     * The stable key of the region.
     */
    readonly id: string;

    /**
     * The name of the region.
     */
    readonly label: string;

    /**
     * The camera center of the region.
     */
    readonly center: google.maps.LatLngLiteral;

    /**
     * The camera zoom of the region.
     */
    readonly zoom: number;

    /**
     * The bounds the viewport directive fits the map to.
     */
    readonly bounds: google.maps.LatLngBoundsLiteral;
}
