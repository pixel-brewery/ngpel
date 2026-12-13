/**
 * The model of the sample shipping form on the form errors page.
 */
export interface IShippingDetails {
    /**
     * The person who receives the parcel.
     */
    readonly recipient: string;

    /**
     * The e-mail address for delivery updates.
     */
    readonly email: string;

    /**
     * The optional phone number for the courier.
     */
    readonly phone: string;

    /**
     * The optional company name.
     */
    readonly company: string;

    /**
     * The street and house number.
     */
    readonly street: string;

    /**
     * The five-digit postcode.
     */
    readonly postcode: string;

    /**
     * The city.
     */
    readonly city: string;

    /**
     * The country.
     */
    readonly country: string;

    /**
     * Optional instructions for the courier.
     */
    readonly notes: string;
}
