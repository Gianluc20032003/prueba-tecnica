'use client'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useRouter, useParams } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function EditarVentaPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [productos, setProductos] = useState<any[]>([])
  const [formData, setFormData] = useState({
    cliente: '',
    producto: '',
    cantidad: '1',
    precioUnitario: '0',
    estado: 'pendiente',
    notas: '',
  })

  useEffect(() => {
    // Cargar productos disponibles
    fetch('/api/inventory-items?limit=1000', { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => setProductos(data.docs || []))
  }, [])

  useEffect(() => {
    const fetchVenta = async () => {
      try {
        const res = await fetch(`/api/ventas/${id}`, {
          credentials: 'include',
        })
        const data = await res.json()

        setFormData({
          cliente: data.cliente,
          producto: typeof data.producto === 'object' ? data.producto.id : data.producto,
          cantidad: data.cantidad.toString(),
          precioUnitario: data.precioUnitario.toString(),
          estado: data.estado,
          notas: data.notas || '',
        })
      } catch (error) {
        console.error('Error fetching venta:', error)
        alert('Error al cargar la venta')
      } finally {
        setLoading(false)
      }
    }

    fetchVenta()
  }, [id])

  useEffect(() => {
    // Actualizar precio cuando se selecciona producto
    if (formData.producto && productos.length > 0) {
      const producto = productos.find((p) => p.id === formData.producto)
      if (producto) {
        setFormData((prev) => ({ ...prev, precioUnitario: producto.precio.toString() }))
      }
    }
  }, [formData.producto, productos])

  const calcularTotal = () => {
    return (parseFloat(formData.precioUnitario) * parseInt(formData.cantidad)).toFixed(2)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const res = await fetch(`/api/ventas/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          cliente: formData.cliente,
          producto: formData.producto,
          cantidad: parseInt(formData.cantidad),
          precioUnitario: parseFloat(formData.precioUnitario),
          total: parseFloat(calcularTotal()),
          estado: formData.estado,
          notas: formData.notas,
        }),
      })

      if (res.ok) {
        alert('Venta actualizada correctamente')
        router.push('/ventas')
      } else {
        const error = await res.json()
        alert(`Error: ${error.message || 'No se pudo actualizar la venta'}`)
      }
    } catch (error) {
      console.error('Error updating venta:', error)
      alert('Error al actualizar la venta')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <ProtectedRoute module="ventas" action="canUpdate">
        <div className="flex items-center justify-center min-h-screen">Cargando...</div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute module="ventas" action="canUpdate">
      <div className="px-4 py-6">
        <div className="mb-6">
          <button onClick={() => router.back()} className="text-blue-600 hover:text-blue-800">
            ← Volver
          </button>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-6">Editar Venta</h1>

        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 max-w-2xl">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Cliente *</label>
              <input
                type="text"
                required
                value={formData.cliente}
                onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Producto *</label>
              <select
                required
                value={formData.producto}
                onChange={(e) => setFormData({ ...formData, producto: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Seleccionar producto</option>
                {productos.map((producto) => (
                  <option key={producto.id} value={producto.id}>
                    {producto.nombre} - ${producto.precio} (Stock: {producto.stock})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Cantidad *</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={formData.cantidad}
                  onChange={(e) => setFormData({ ...formData, cantidad: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Precio Unitario *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.precioUnitario}
                  onChange={(e) => setFormData({ ...formData, precioUnitario: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Total</label>
              <div className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50 text-gray-900 font-semibold">
                ${calcularTotal()}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Estado *</label>
              <select
                required
                value={formData.estado}
                onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="pendiente">Pendiente</option>
                <option value="completada">Completada</option>
                <option value="cancelada">Cancelada</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Notas</label>
              <textarea
                rows={3}
                value={formData.notas}
                onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium disabled:opacity-50"
            >
              {saving ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </form>
      </div>
    </ProtectedRoute>
  )
}
