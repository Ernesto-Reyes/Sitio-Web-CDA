import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Configuración del sitio',
  admin: { group: 'Configuración' },
  fields: [
    {
      name: 'comercialEmail',
      label: 'Correo comercial',
      type: 'email',
      required: true,
      defaultValue: 'comercial@cda-robotics.com',
    },
    {
      name: 'recruitmentEmail',
      label: 'Correo de reclutamiento',
      type: 'email',
      required: true,
      defaultValue: 'recruitment@cda-robotics.com',
    },
    {
      name: 'socialLinks',
      label: 'Redes sociales',
      type: 'array',
      fields: [
        {
          name: 'platform',
          label: 'Plataforma',
          type: 'select',
          required: true,
          options: [
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'YouTube', value: 'youtube' },
          ],
        },
        {
          name: 'url',
          label: 'URL',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'footerDescription',
      label: 'Descripción del footer',
      type: 'textarea',
      localized: true,
    },
  ],
}
