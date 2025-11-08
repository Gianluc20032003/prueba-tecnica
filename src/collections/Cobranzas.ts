import { CollectionConfig } from 'payload'
import type { User } from '../payload-types'

const checkPermission = async (userId: string, module: string, action: string, payload: any) => {
  const permission = await payload.find({
    collection: 'permissions',
    where: { user: { equals: userId } },
  })
  return permission.docs[0]?.[module]?.[action] || false
}

export const Cobranzas: CollectionConfig = {
  slug: 'cobranzas',
  access: {
    read: async ({ req }) => {
      const user = req.user as User
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'cobranzas', 'canRead', req.payload)
    },
    create: async ({ req }) => {
      const user = req.user as User
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'cobranzas', 'canCreate', req.payload)
    },
    update: async ({ req }) => {
      const user = req.user as User
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'cobranzas', 'canUpdate', req.payload)
    },
    delete: async ({ req }) => {
      const user = req.user as User
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'cobranzas', 'canDelete', req.payload)
    },
  },
  fields: [
    {
      name: 'venta',
      type: 'relationship',
      relationTo: 'ventas',
      required: true,
    },
    {
      name: 'cliente',
      type: 'text',
      required: true,
    },
    {
      name: 'monto',
      type: 'number',
      required: true,
    },
    {
      name: 'montoPagado',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'fechaVencimiento',
      type: 'date',
      required: true,
    },
    {
      name: 'fechaPago',
      type: 'date',
    },
    {
      name: 'estado',
      type: 'select',
      required: true,
      defaultValue: 'pendiente',
      options: [
        { label: 'Pendiente', value: 'pendiente' },
        { label: 'Pagado Parcial', value: 'parcial' },
        { label: 'Pagado', value: 'pagado' },
        { label: 'Vencido', value: 'vencido' },
      ],
    },
    {
      name: 'metodoPago',
      type: 'select',
      options: [
        { label: 'Efectivo', value: 'efectivo' },
        { label: 'Transferencia', value: 'transferencia' },
        { label: 'Tarjeta', value: 'tarjeta' },
        { label: 'Cheque', value: 'cheque' },
      ],
    },
    {
      name: 'notas',
      type: 'textarea',
    },
  ],
}
