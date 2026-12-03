import type { GlobalConfig } from 'payload'

export const TermsOfService: GlobalConfig = {
  slug: 'terms-of-service',
  label: 'Términos',
  admin: { group: 'Legales' },
  fields: [
    {
      name: 'content',
      label: 'Contenido',
      type: 'richText',
      localized: true,
    },
  ],
}
