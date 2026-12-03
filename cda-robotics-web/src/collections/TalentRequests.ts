import type { CollectionConfig } from 'payload'

/**
 * Perfiles que puede solicitar una empresa. Igual que las categorías
 * de servicios: clave fija, la interfaz traduce la etiqueta.
 */
export const TALENT_ROLES = [
  { label: 'Programador PLC', value: 'programador-plc' },
  { label: 'Programador de robots', value: 'programador-robots' },
  { label: 'Ingeniero de comisionamiento virtual', value: 'comisionamiento-virtual' },
  { label: 'Ingeniero de diseño mecánico', value: 'diseno-mecanico' },
  { label: 'Ingeniero de diseño eléctrico', value: 'diseno-electrico' },
  { label: 'Otro', value: 'otro' },
] as const

export const TalentRequests: CollectionConfig = {
  slug: 'talent-requests',
  labels: {
    singular: 'Solicitud de talento',
    plural: 'Solicitudes de talento',
  },
  admin: {
    group: 'Operación',
    description:
      'Formulario "¿Buscas talento?": lo llena una EMPRESA que necesita personal. Los talentos (candidatos) tendrán su propio registro más adelante, con base de datos aparte.',
    useAsTitle: 'companyName',
    defaultColumns: ['companyName', 'status', 'createdAt'],
  },
  // create: () => true = cualquier visitante puede CREAR (es el formulario
  // público). Leer/editar sigue siendo solo para usuarios del admin.
  access: {
    create: () => true,
  },
  fields: [
    {
      name: 'companyName',
      label: 'Empresa',
      type: 'text',
      required: true,
    },
    {
      name: 'contactName',
      label: 'Nombre de contacto',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      label: 'Correo',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      label: 'Teléfono',
      type: 'text',
    },
    {
      name: 'roles',
      label: 'Perfiles requeridos',
      type: 'select',
      hasMany: true,
      options: [...TALENT_ROLES],
    },
    {
      name: 'technologies',
      label: 'Tecnologías / marcas',
      type: 'array',
      fields: [{ name: 'name', label: 'Nombre', type: 'text', required: true }],
      admin: {
        description: 'Ej: Siemens, Allen Bradley, KUKA, Fanuc.',
      },
    },
    {
      name: 'headcount',
      label: 'Número de posiciones',
      type: 'number',
    },
    {
      name: 'place',
      label: 'Ubicación',
      type: 'text',
      admin: {
        description: 'Dónde se requiere el talento (planta, ciudad, país).',
      },
    },
    {
      name: 'startDate',
      label: 'Inicio estimado',
      type: 'text',
      admin: {
        description: 'Texto libre: "inmediato", "enero 2027", etc.',
      },
    },
    {
      name: 'comments',
      label: 'Comentarios',
      type: 'textarea',
    },
    {
      name: 'consent',
      label: 'Acepta el aviso de privacidad',
      type: 'checkbox',
      required: true,
      defaultValue: false,
    },
    // Mini-pipeline: es el "filtro ATS" esencial. Cuando la empresa
    // contrate un ATS real, estos datos se exportan o se conectan.
    {
      name: 'status',
      label: 'Estatus',
      type: 'select',
      defaultValue: 'nuevo',
      options: [
        { label: 'Nuevo', value: 'nuevo' },
        { label: 'En revisión', value: 'en-revision' },
        { label: 'Contactado', value: 'contactado' },
        { label: 'Cerrado', value: 'cerrado' },
      ],
      admin: {
        description: 'Flujo interno: nuevo → en revisión → contactado → cerrado.',
      },
    },
  ],
}
