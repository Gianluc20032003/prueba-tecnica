'use client'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { usePermissions } from '@/hooks/usePermissions'

export default function DashboardPage() {
  const { user, permissions } = usePermissions()

  return (
    <ProtectedRoute>
      <div className="px-4 py-6 sm:px-0">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Bienvenido, {user?.name || user?.email}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {permissions?.inventario?.canRead && (
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <h3 className="text-lg font-medium text-gray-900">Inventario</h3>
                <p className="mt-1 text-sm text-gray-500">Gestiona productos del inventario</p>
                <div className="mt-4 text-sm">
                  <p>✓ Lectura: {permissions.inventario.canRead ? 'Sí' : 'No'}</p>
                  <p>✓ Crear: {permissions.inventario.canCreate ? 'Sí' : 'No'}</p>
                  <p>✓ Editar: {permissions.inventario.canUpdate ? 'Sí' : 'No'}</p>
                  <p>✓ Eliminar: {permissions.inventario.canDelete ? 'Sí' : 'No'}</p>
                </div>
              </div>
            </div>
          )}

          {permissions?.ventas?.canRead && (
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <h3 className="text-lg font-medium text-gray-900">Ventas</h3>
                <p className="mt-1 text-sm text-gray-500">Gestiona ventas</p>
                <div className="mt-4 text-sm">
                  <p>✓ Lectura: {permissions.ventas.canRead ? 'Sí' : 'No'}</p>
                  <p>✓ Crear: {permissions.ventas.canCreate ? 'Sí' : 'No'}</p>
                  <p>✓ Editar: {permissions.ventas.canUpdate ? 'Sí' : 'No'}</p>
                  <p>✓ Eliminar: {permissions.ventas.canDelete ? 'Sí' : 'No'}</p>
                </div>
              </div>
            </div>
          )}

          {permissions?.cobranzas?.canRead && (
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <h3 className="text-lg font-medium text-gray-900">Cobranzas</h3>
                <p className="mt-1 text-sm text-gray-500">Gestiona cobranzas</p>
                <div className="mt-4 text-sm">
                  <p>✓ Lectura: {permissions.cobranzas.canRead ? 'Sí' : 'No'}</p>
                  <p>✓ Crear: {permissions.cobranzas.canCreate ? 'Sí' : 'No'}</p>
                  <p>✓ Editar: {permissions.cobranzas.canUpdate ? 'Sí' : 'No'}</p>
                  <p>✓ Eliminar: {permissions.cobranzas.canDelete ? 'Sí' : 'No'}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  )
}
