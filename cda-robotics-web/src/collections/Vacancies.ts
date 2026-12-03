import type { CollectionConfig } from 'payload'

export const Vacancies: CollectionConfig = {
  slug: 'vacancies',
  labels: { singular: 'Vacante', plural: 'Vacantes' },
  admin: {
    group: 'Contenido',
    useAsTitle: 'title',
    defaultColumns: ['title', 'location', 'englishLevel', 'active'],
  },
  fields: [
    {
      name: 'title',
      label: 'Puesto',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'location',
      label: 'Sede',
      type: 'select',
      options: [
        { label: 'Puebla, México', value: 'puebla' },
        { label: 'Orlando, EUA', value: 'orlando' },
        { label: 'North York, Canadá', value: 'north-york' },
        { label: 'Londres, Reino Unido', value: 'londres' },
        { label: 'Remoto', value: 'remoto' },
      ],
    },
    {
      name: 'description',
      label: 'Descripción',
      type: 'richText',
      localized: true,
    },
    {
      name: 'requirements',
      label: 'Requisitos',
      type: 'richText',
      localized: true,
    },
    {
      name: 'technologies',
      label: 'Tecnologías',
      type: 'array',
      fields: [
        { name: 'name', label: 'Nombre', type: 'text', required: true },
      ],
      admin: {
        description: 'Ej: Allen Bradley, Siemens, KUKA, Fanuc, ABB.',
      },
    },
    {
      name: 'englishLevel',
      label: 'Nivel de inglés',
      type: 'select',
      options: [
        { label: 'No requerido', value: 'ninguno' },
        { label: 'B1', value: 'b1' },
        { label: 'B2', value: 'b2' },
      ],
    },
    {
      name: 'active',
      label: 'Activa',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description:
          'Cuando se cierre la vacante, desmarca en vez de borrar: conserva el historial.',
      },
    },
    {
      name: 'order',
      label: 'Orden',
      type: 'number',
      defaultValue: 0,
    },
  ],
}
