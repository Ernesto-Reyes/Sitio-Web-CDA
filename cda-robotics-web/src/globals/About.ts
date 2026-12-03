import type { GlobalConfig } from 'payload'

export const About: GlobalConfig = {
  slug: 'about',
  label: 'Nosotros',
  admin: { group: 'Contenido' },
  fields: [
    {
      name: 'qualityPolicy',
      label: 'Política de calidad',
      type: 'richText',
      localized: true,
      admin: {
        description:
          'Texto real del sitio actual. Se carga con el seed script.',
      },
    },
    {
      name: 'history',
      label: 'Historia / naming',
      type: 'textarea',
      localized: true,
      admin: {
        description: 'Pendiente: contenido a confirmar con la empresa.',
      },
    },
    {
      name: 'mision',
      label: 'Misión',
      type: 'textarea',
      localized: true,
      admin: {
        description: 'Pendiente: no está publicada en el sitio actual.',
      },
    },
    {
      name: 'vision',
      label: 'Visión',
      type: 'textarea',
      localized: true,
      admin: {
        description: 'Pendiente: no está publicada en el sitio actual.',
      },
    },
    {
      name: 'values',
      label: 'Valores',
      type: 'array',
      localized: true,
      fields: [
        { name: 'title', label: 'Nombre', type: 'text', required: true },
        {
          name: 'description',
          label: 'Descripción',
          type: 'textarea',
          required: true,
        },
      ],
    },
    {
      name: 'certifications',
      label: 'Certificaciones',
      type: 'array',
      fields: [
        { name: 'name', label: 'Nombre', type: 'text', required: true },
        {
          name: 'description',
          label: 'Descripción',
          type: 'textarea',
        },
        {
          name: 'file',
          label: 'Archivo (PDF)',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description:
              'Los PDF del certificado ISO y de IQNET se suben a Media.',
          },
        },
      ],
    },
  ],
}
