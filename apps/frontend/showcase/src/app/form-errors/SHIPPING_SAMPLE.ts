// #region Imports

import type { IShippingDetails } from './IShippingDetails';

// #endregion

/**
 * A complete, valid sample shipping address.
 */
export const SHIPPING_SAMPLE: IShippingDetails = {
    recipient: 'Grace Hopper',
    email: 'grace.hopper@example.com',
    phone: '+1 202 555 0147',
    company: 'Compiler Works',
    street: '42 Harbor Road',
    postcode: '20500',
    city: 'Arlington',
    country: 'United States',
    notes: 'Leave the parcel at the reception desk.',
};
