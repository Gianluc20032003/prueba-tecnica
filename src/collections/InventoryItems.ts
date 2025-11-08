import { CollectionConfig } from 'payload'

const checkPermission = async (userId: string, module: string, action: string, payload: any) => {
  const permission = await payload.find({
    collection: 'permissions',
    where: { user: { equals: userId } },
  })

  return permission.docs[0]?.[module]?.[action] || false
}

export const InventoryItems: CollectionConfig = {
  slug: 'inventory-items',
  access: {
    read: async ({ req: { user, payload } }) => {
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'inventario', 'canRead', payload)
    },
    create: async ({ req: { user, payload } }) => {
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'inventario', 'canCreate', payload)
    },
    update: async ({ req: { user, payload } }) => {
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'inventario', 'canUpdate', payload)
    },
    delete: async ({ req: { user, payload } }) => {
      if (!user) return false
      if ((user as any).role === 'admin') return true
      return await checkPermission(user.id, 'inventario', 'canDelete', payload)
    },
  },
  fields: [
    { name: 'nombre', type: 'text', required: true },
    { name: 'sku', type: 'text', required: true, unique: true },
    { name: 'precio', type: 'number', required: true },
    { name: 'stock', type: 'number', required: true },
    { name: 'descripcion', type: 'textarea' },
    {
      name: 'imagen',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
