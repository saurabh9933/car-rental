import type { CollectionConfig } from 'payload'

export const Bookings: CollectionConfig = {
  slug: 'bookings',
  admin: {
    useAsTitle: 'bookingCode',
  },
  fields: [
    {
      name: 'bookingCode',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'vehicle',
      type: 'relationship',
      relationTo: 'vehicles',
      required: true,
    },
    {
      name: 'riderName',
      type: 'text',
      required: true,
    },
    {
      name: 'riderPhone',
      type: 'text',
      required: true,
    },
    {
      name: 'pickupLocation',
      type: 'text',
      required: true,
    },
    {
      name: 'dropoffLocation',
      type: 'text',
      required: true,
    },
    {
      name: 'packageType',
      type: 'select',
      required: true,
      options: [
        { label: 'Quick Drop (15–45 min)', value: 'quick_drop' },
        { label: '1 Hr Express', value: 'express_1h' },
        { label: 'Hourly (4h)', value: 'hourly_4h' },
        { label: 'Daily (24h)', value: 'daily_24h' },
        { label: 'Weekly (7d)', value: 'weekly_7d' },
      ],
    },
    {
      name: 'driverPreference',
      type: 'select',
      defaultValue: 'men',
      options: [{ label: 'Men Driver', value: 'men' }],
    },
    {
      name: 'paymentMethod',
      type: 'select',
      required: true,
      options: [
        { label: 'UPI (GPay / PhonePe / Paytm)', value: 'upi' },
        { label: 'Cash at Pickup (20% UPI Advance)', value: 'cash' },
      ],
    },
    {
      name: 'totalInr',
      type: 'number',
      required: true,
    },
    {
      name: 'commissionInr',
      type: 'number',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'pending',
      options: [
        { label: 'Pending Partner Accept', value: 'pending' },
        { label: 'Accepted', value: 'accepted' },
        { label: 'Active Trip', value: 'active' },
        { label: 'Completed', value: 'completed' },
        { label: 'Cancelled', value: 'cancelled' },
      ],
    },
    {
      name: 'liveShareConsent',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
