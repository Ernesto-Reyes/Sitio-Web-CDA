import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: { singular: 'Artículo', plural: 'Artículos' },
  admin: {
    group: 'Contenido',
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishedDate', 'author'],
  },
  // NUEVO para ti: borradores. La empresa puede escribir un artículo
  // sin publicarlo hasta que esté listo.
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'title',
      label: 'Título',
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
          'El sitio actual usa el mismo slug para ES y EN. No lo cambies después: rompe los enlaces indexados en Google.',
      },
    },
    {
      name: 'cover',
      label: 'Imagen de portada',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'excerpt',
      label: 'Extracto',
      type: 'textarea',
      localized: true,
      admin: { description: 'Resumen para la tarjeta del listado.' },
    },
    {
      name: 'content',
      label: 'Contenido',
      type: 'richText',
      required: true,
      localized: true,
    },
    {
      name: 'publishedDate',
      label: 'Fecha de publicación',
      type: 'date',
      required: true,
      admin: { date: { pickerAppearance: 'dayOnly' } },
    },
    {
      name: 'author',
      label: 'Autor',
      type: 'text',
    },
  ],
}
