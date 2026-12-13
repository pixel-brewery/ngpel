// #region Imports

import type { IShippingDetails } from './IShippingDetails';

// #endregion

/**
 * The empty shipping form.
 */
export const EMPTY_SHIPPING: IShippingDetails = {
    recipient: '',
    email: '',
    phone: '',
    company: '',
    street: '',
    postcode: '',
    city: '',
    country: '',
    notes: '',
};
