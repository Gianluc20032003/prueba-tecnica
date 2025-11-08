'use client'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { usePermissions } from '@/hooks/usePermissions'
import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Cobranza {
  id: string
  venta: {
    cliente: string
    total: number
  }
  cliente: string
  monto: number
  montoPagado: number
  fechaVencimiento: string
  fechaPago?: string
  estado: string
  metodoPago?: string
  notas?: string
}

export default function CobranzasPage() {
  const [cobranzas, setCobranzas] = useState<Cobranza[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [totalDocs, setTotalDocs] = useState(0)
  const { permissions } = usePermissions()

  const fetchCobranzas = async (pageNum: number) => {
    setLoading(true)
    try {
      const res = await fetch(`/api/cobranzas?page=${pageNum}&limit=10`, {
        credentials: 'include',
      })
      const data = await res.json()
      setCobranzas(data.docs || [])
      setTotalPages(data.totalPages || 1)
      setTotalDocs(data.totalDocs || 0)
    } catch (error) {
      console.error('Error fetching cobranzas:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCobranzas(page)
  }, [page])

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta cobranza?')) return

    try {
      const res = await fetch(`/api/cobranzas/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      })

      if (res.ok) {
        setCobranzas(cobranzas.filter((cobranza) => cobranza.id !== id))
        alert('Cobranza eliminada correctamente')
      } else {
        alert('Error al eliminar la cobranza')
      }
    } catch (error) {
      console.error('Error deleting cobranza:', error)
      alert('Error al eliminar la cobranza')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES')
  }

  const getEstadoBadge = (estado: string) => {
    const colors = {
      pendiente: 'bg-yellow-100 text-yellow-800',
      parcial: 'bg-blue-100 text-blue-800',
      pagado: 'bg-green-100 text-green-800',
      vencido: 'bg-red-100 text-red-800',
    }
    return colors[estado as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  const calcularPendiente = (monto: number, montoPagado: number) => {
    return (monto - montoPagado).toFixed(2)
  }

  return (
    <ProtectedRoute module="cobranzas" action="canRead">
      <div className="px-4 py-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Cobranzas</h1>

          {permissions?.cobranzas?.canCreate && (
            <Link
              href="/cobranzas/nueva"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium"
            >
              + Nueva Cobranza
            </Link>
          )}
        </div>

        {loading ? (
          <div className="text-center py-10">Cargando...</div>
        ) : cobranzas.length === 0 ? (
          <div className="bg-white shadow rounded-lg p-6 text-center text-gray-500">
            No hay cobranzas registradas
          </div>
        ) : (
          <>
            <div className="bg-white shadow overflow-hidden rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Cliente
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Monto Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Pagado
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Pendiente
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Vencimiento
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Estado
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {cobranzas.map((cobranza) => (
                    <tr key={cobranza.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {cobranza.cliente}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${cobranza.monto.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                        ${cobranza.montoPagado.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                        ${calcularPendiente(cobranza.monto, cobranza.montoPagado)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {formatDate(cobranza.fechaVencimiento)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getEstadoBadge(cobranza.estado)}`}
                        >
                          {cobranza.estado}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        {permissions?.cobranzas?.canUpdate && (
                          <Link
                            href={`/cobranzas/${cobranza.id}`}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            Editar
                          </Link>
                        )}
                        {permissions?.cobranzas?.canDelete && (
                          <button
                            onClick={() => handleDelete(cobranza.id)}
                            className="text-red-600 hover:text-red-900 ml-4"
                          >
                            Eliminar
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginación */}
            <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 mt-4 rounded-lg shadow">
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    Mostrando <span className="font-medium">{(page - 1) * 10 + 1}</span> a{' '}
                    <span className="font-medium">{Math.min(page * 10, totalDocs)}</span> de{' '}
                    <span className="font-medium">{totalDocs}</span> resultados
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                    <button
                      onClick={() => setPage(page - 1)}
                      disabled={page === 1}
                      className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                    >
                      ← Anterior
                    </button>
                    <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                      Página {page} de {totalPages}
                    </span>
                    <button
                      onClick={() => setPage(page + 1)}
                      disabled={page === totalPages}
                      className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                    >
                      Siguiente →
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </ProtectedRoute>
  )
}
