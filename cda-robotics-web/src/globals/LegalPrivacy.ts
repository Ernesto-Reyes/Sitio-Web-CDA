import type { GlobalConfig } from 'payload'

// Texto legal de instancia única. Se migra del sitio actual; la
// política de cookies es página NUEVA: arranca como placeholder
// hasta que la empresa apruebe el texto.
export const PrivacyPolicy: GlobalConfig = {
  slug: 'privacy-policy',
  label: 'Privacidad',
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
