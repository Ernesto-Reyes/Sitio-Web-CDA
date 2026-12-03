import type { CollectionConfig } from 'payload'

export const Locations: CollectionConfig = {
  slug: 'locations',
  labels: { singular: 'Sede', plural: 'Sedes' },
  admin: {
    group: 'Contenido',
    useAsTitle: 'city',
    defaultColumns: ['country', 'city', 'phone'],
  },
  fields: [
    {
      name: 'country',
      label: 'País',
      type: 'select',
      required: true,
      options: [
        { label: 'México', value: 'mx' },
        { label: 'Estados Unidos', value: 'us' },
        { label: 'Canadá', value: 'ca' },
        { label: 'Reino Unido', value: 'uk' },
      ],
    },
    {
      name: 'legalEntity',
      label: 'Entidad legal',
      type: 'text',
      required: true,
      admin: {
        description:
          'Razón social completa. Ej: CDA Robotics and Industrial Development, S.A. de C.V.',
      },
    },
    {
      name: 'city',
      label: 'Ciudad',
      type: 'text',
      required: true,
    },
    {
      name: 'address',
      label: 'Dirección',
      type: 'textarea',
      required: true,
    },
    {
      name: 'phone',
      label: 'Teléfono',
      type: 'text',
    },
    {
      name: 'mapUrl',
      label: 'Enlace de Google Maps',
      type: 'text',
      admin: {
        description: 'URL del embed o del lugar en Google Maps.',
      },
    },
    {
      name: 'order',
      label: 'Orden',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Menor número = aparece primero en Presencia Internacional.',
      },
    },
  ],
}
