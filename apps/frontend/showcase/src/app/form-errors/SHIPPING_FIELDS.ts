// #region Imports

import type { IShippingField } from './IShippingField';

// #endregion

/**
 * The fields of the sample shipping form in display order.
 */
export const SHIPPING_FIELDS: ReadonlyArray<IShippingField> = [
    { key: 'recipient', label: 'Recipient', required: true, multiline: false },
    { key: 'email', label: 'E-mail for delivery updates', required: true, multiline: false },
    { key: 'phone', label: 'Phone', required: false, multiline: false },
    { key: 'company', label: 'Company', required: false, multiline: false },
    { key: 'street', label: 'Street and number', required: true, multiline: false },
    { key: 'postcode', label: 'Postcode', required: true, multiline: false },
    { key: 'city', label: 'City', required: true, multiline: false },
    { key: 'country', label: 'Country', required: true, multiline: false },
    { key: 'notes', label: 'Notes for the courier', required: false, multiline: true },
];
