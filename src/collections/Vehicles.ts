import type { CollectionConfig } from 'payload'

export const Vehicles: CollectionConfig = {
  slug: 'vehicles',
  admin: {
    useAsTitle: 'name',
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'Two-Wheeler (Scooter/Bike)', value: 'bike' },
        { label: 'Car (Hatchback/Sedan/SUV)', value: 'car' },
      ],
    },
    {
      name: 'rentalMode',
      type: 'select',
      required: true,
      options: [
        { label: 'With Driver', value: 'with_driver' },
        { label: 'Pick & Drop (Short Time)', value: 'pick_drop' },
      ],
    },
    {
      name: 'city',
      type: 'select',
      required: true,
      options: [
        { label: 'Bengaluru', value: 'bengaluru' },
        { label: 'Pune', value: 'pune' },
        { label: 'Jaipur', value: 'jaipur' },
        { label: 'Kochi', value: 'kochi' },
      ],
    },
    {
      name: 'hub',
      type: 'relationship',
      relationTo: 'hubs',
    },
    {
      name: 'hourlyRateInr',
      type: 'number',
      required: true,
    },
    {
      name: 'dailyRateInr',
      type: 'number',
      required: true,
    },
    {
      name: 'depositInr',
      type: 'number',
      required: true,
      defaultValue: 1000,
    },
    {
      name: 'plateType',
      type: 'select',
      options: [
        { label: 'Black/Yellow (Self-Drive Permit)', value: 'self_drive_commercial' },
        { label: 'Yellow Plate (Chauffeur Commercial)', value: 'yellow_commercial' },
      ],
    },
    {
      name: 'kycVerified',
      type: 'checkbox',
      defaultValue: true,
    },
    {
      name: 'available',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
