import type { GlobalConfig } from 'payload'

export const CookiePolicy: GlobalConfig = {
  slug: 'cookie-policy',
  label: 'Cookies',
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
