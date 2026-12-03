import type { CollectionConfig } from 'payload'

export const SERVICE_CATEGORIES = [
  { label: 'Programación', value: 'programacion' },
  { label: 'Ingeniería y Comisionamiento', value: 'ingenieria-comisionamiento' },
  { label: 'Mantenimiento y Soporte', value: 'mantenimiento-soporte' },
  { label: 'Gestión y Capacitación', value: 'gestion-capacitacion' },
] as const

export const Services: CollectionConfig = {
  slug: 'services',
  labels: { singular: 'Servicio', plural: 'Servicios' },
  admin: {
    group: 'Contenido',
    useAsTitle: 'name',
    defaultColumns: ['name', 'category', 'order'],
  },
  fields: [
    {
      name: 'name',
      label: 'Nombre',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'slug',
      label: 'Slug (URL)',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          'Ej: programacion-plc. Sin acentos ni espacios. IGUAL en ambos idiomas (el sitio actual usa la misma URL para ES y EN).',
      },
    },
    {
      name: 'category',
      label: 'Categoría',
      type: 'select',
      required: true,
      options: [...SERVICE_CATEGORIES],
    },
    {
      name: 'summary',
      label: 'Resumen corto',
      type: 'textarea',
      required: true,
      localized: true,
      admin: { description: 'Texto de la tarjeta: 1-2 líneas.' },
    },
    {
      name: 'content',
      label: 'Contenido de la página',
      type: 'richText',
      localized: true,
    },
    {
      name: 'image',
      label: 'Imagen',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'order',
      label: 'Orden',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Menor número = aparece primero dentro de su categoría.',
      },
    },
  ],
}
