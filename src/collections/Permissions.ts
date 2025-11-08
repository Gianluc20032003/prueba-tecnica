import { CollectionConfig } from 'payload'

export const Permissions: CollectionConfig = {
  slug: 'permissions',
  admin: {
    hidden: ({ user }) => (user as any)?.role !== 'admin',
  },
  access: {
    read: ({ req: { user } }) => {
      if (!user) return false
      if ((user as any)?.role === 'admin') return true
      // Users pueden leer solo su propio documento de permisos
      return {
        user: {
          equals: user.id,
        },
      }
    },
    create: ({ req: { user } }) => (user as any)?.role === 'admin',
    update: ({ req: { user } }) => (user as any)?.role === 'admin',
    delete: ({ req: { user } }) => (user as any)?.role === 'admin',
  },
  fields: [
    {
      name: 'user',
      type: 'relationship',
      relationTo: 'users',
      required: true,
      unique: true,
    },
    {
      name: 'inventario',
      type: 'group',
      fields: [
        { name: 'canRead', type: 'checkbox', defaultValue: false },
        { name: 'canCreate', type: 'checkbox', defaultValue: false },
        { name: 'canUpdate', type: 'checkbox', defaultValue: false },
        { name: 'canDelete', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      name: 'ventas',
      type: 'group',
      fields: [
        { name: 'canRead', type: 'checkbox', defaultValue: false },
        { name: 'canCreate', type: 'checkbox', defaultValue: false },
        { name: 'canUpdate', type: 'checkbox', defaultValue: false },
        { name: 'canDelete', type: 'checkbox', defaultValue: false },
      ],
    },
    {
      name: 'cobranzas',
      type: 'group',
      fields: [
        { name: 'canRead', type: 'checkbox', defaultValue: false },
        { name: 'canCreate', type: 'checkbox', defaultValue: false },
        { name: 'canUpdate', type: 'checkbox', defaultValue: false },
        { name: 'canDelete', type: 'checkbox', defaultValue: false },
      ],
    },
  ],
}
