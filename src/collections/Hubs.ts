import type { CollectionConfig } from 'payload'

export const Hubs: CollectionConfig = {
  slug: 'hubs',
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
      name: 'city',
      type: 'select',
      required: true,
      options: [
        { label: 'Bengaluru (Pilot)', value: 'bengaluru' },
        { label: 'Pune', value: 'pune' },
        { label: 'Jaipur', value: 'jaipur' },
        { label: 'Kochi', value: 'kochi' },
      ],
    },
    {
      name: 'area',
      type: 'text',
      required: true,
    },
    {
      name: 'lat',
      type: 'number',
      required: true,
    },
    {
      name: 'lng',
      type: 'number',
      required: true,
    },
    {
      name: 'inServiceZone',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
