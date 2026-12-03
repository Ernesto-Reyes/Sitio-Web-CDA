import type { CollectionConfig } from 'payload'
import { SERVICE_CATEGORIES } from './Services'

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  labels: {
    singular: 'Mensaje de contacto',
    plural: 'Mensajes de contacto',
  },
  admin: {
    group: 'Operación',
    useAsTitle: 'name',
    defaultColumns: ['name', 'serviceCategory', 'status', 'createdAt'],
  },
  // Formulario comercial público: cualquiera puede crear; solo el
  // equipo lee (acceso por defecto requiere sesión de admin).
  access: {
    create: () => true,
  },
  fields: [
    {
      name: 'name',
      label: 'Nombre',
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
      name: 'company',
      label: 'Empresa',
      type: 'text',
    },
    {
      name: 'serviceCategory',
      label: 'Categoría de interés',
      type: 'select',
      options: [...SERVICE_CATEGORIES, { label: 'Otro', value: 'otro' }],
    },
    {
      name: 'message',
      label: 'Mensaje',
      type: 'textarea',
      required: true,
    },
    {
      name: 'consent',
      label: 'Acepta el aviso de privacidad',
      type: 'checkbox',
      required: true,
      defaultValue: false,
      admin: {
        description:
          'Obligatorio (LFPDPPP): no se debe guardar un dato personal sin consentimiento.',
      },
    },
    {
      name: 'status',
      label: 'Estatus',
      type: 'select',
      defaultValue: 'nuevo',
      options: [
        { label: 'Nuevo', value: 'nuevo' },
        { label: 'En proceso', value: 'en-proceso' },
        { label: 'Cerrado', value: 'cerrado' },
      ],
    },
  ],
}
