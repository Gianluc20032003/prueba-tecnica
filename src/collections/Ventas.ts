import { CollectionConfig } from 'payload'
import type { User } from '../payload-types'

const checkPermission = async (userId: string, module: string, action: string, payload: any) => {
  const permission = await payload.find({
    collection: 'permissions',
    where: { user: { equals: userId } },
  })
  return permission.docs[0]?.[module]?.[action] || false
}

export const Ventas: CollectionConfig = {
  slug: 'ventas',
  access: {
    read: async ({ req }) => {
      const user = req.user as User
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'ventas', 'canRead', req.payload)
    },
    create: async ({ req }) => {
      const user = req.user as User
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'ventas', 'canCreate', req.payload)
    },
    update: async ({ req }) => {
      const user = req.user as User
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'ventas', 'canUpdate', req.payload)
    },
    delete: async ({ req }) => {
      const user = req.user as User
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'ventas', 'canDelete', req.payload)
    },
  },
  fields: [
    {
      name: 'cliente',
      type: 'text',
      required: true,
    },
    {
      name: 'producto',
      type: 'relationship',
      relationTo: 'inventory-items',
      required: true,
    },
    {
      name: 'cantidad',
      type: 'number',
      required: true,
      min: 1,
    },
    {
      name: 'precioUnitario',
      type: 'number',
      required: true,
    },
    {
      name: 'total',
      type: 'number',
      required: true,
    },
    {
      name: 'fecha',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
    },
    {
      name: 'estado',
      type: 'select',
      required: true,
      defaultValue: 'pendiente',
      options: [
        { label: 'Pendiente', value: 'pendiente' },
        { label: 'Completada', value: 'completada' },
        { label: 'Cancelada', value: 'cancelada' },
      ],
    },
    {
      name: 'notas',
      type: 'textarea',
    },
  ],
}
