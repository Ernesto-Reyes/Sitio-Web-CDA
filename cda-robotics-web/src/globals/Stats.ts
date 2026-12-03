import type { GlobalConfig } from 'payload'

export const Stats: GlobalConfig = {
  slug: 'stats',
  label: 'Indicadores',
  admin: { group: 'Configuración' },
  fields: [
    {
      name: 'projects',
      label: 'Proyectos completados',
      type: 'text',
      defaultValue: '50+',
    },
    {
      name: 'experts',
      label: 'Programadores expertos',
      type: 'text',
      defaultValue: '60+',
    },
    {
      name: 'satisfaction',
      label: 'Satisfacción del cliente',
      type: 'text',
      defaultValue: '91.3%',
    },
    {
      name: 'years',
      label: 'Años de experiencia',
      type: 'text',
      defaultValue: '6',
    },
  ],
}
