'use client'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function NuevaCobranzaPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [ventas, setVentas] = useState<any[]>([])
  const [formData, setFormData] = useState({
    venta: '',
    cliente: '',
    monto: '0',
    montoPagado: '0',
    fechaVencimiento: '',
    fechaPago: '',
    estado: 'pendiente',
    metodoPago: '',
    notas: '',
  })

  useEffect(() => {
    // Cargar ventas disponibles
    fetch('/api/ventas?limit=1000', { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => setVentas(data.docs || []))
  }, [])

  useEffect(() => {
    // Actualizar datos cuando se selecciona venta
    if (formData.venta) {
      const venta = ventas.find((v) => v.id === formData.venta)
      if (venta) {
        setFormData((prev) => ({
          ...prev,
          cliente: venta.cliente,
          monto: venta.total.toString(),
        }))
      }
    }
  }, [formData.venta, ventas])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/cobranzas', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          venta: formData.venta,
          cliente: formData.cliente,
          monto: parseFloat(formData.monto),
          montoPagado: parseFloat(formData.montoPagado),
          fechaVencimiento: formData.fechaVencimiento,
          fechaPago: formData.fechaPago || null,
          estado: formData.estado,
          metodoPago: formData.metodoPago || null,
          notas: formData.notas,
        }),
      })

      if (res.ok) {
        alert('Cobranza creada correctamente')
        router.push('/cobranzas')
      } else {
        const error = await res.json()
        alert(`Error: ${error.message || 'No se pudo crear la cobranza'}`)
      }
    } catch (error) {
      console.error('Error creating cobranza:', error)
      alert('Error al crear la cobranza')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ProtectedRoute module="cobranzas" action="canCreate">
      <div className="px-4 py-6">
        <div className="mb-6">
          <button onClick={() => router.back()} className="text-blue-600 hover:text-blue-800">
            ← Volver
          </button>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-6">Nueva Cobranza</h1>

        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 max-w-2xl">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Venta Relacionada *</label>
              <select
                required
                value={formData.venta}
                onChange={(e) => setFormData({ ...formData, venta: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Seleccionar venta</option>
                {ventas.map((venta) => (
                  <option key={venta.id} value={venta.id}>
                    {venta.cliente} - ${venta.total.toFixed(2)} -{' '}
                    {new Date(venta.fecha).toLocaleDateString()}
                  </option>
                ))}
              </select>
            </div>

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

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Monto Total *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.monto}
                  onChange={(e) => setFormData({ ...formData, monto: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Monto Pagado</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.montoPagado}
                  onChange={(e) => setFormData({ ...formData, montoPagado: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Pendiente</label>
              <div className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50 text-red-600 font-semibold">
                ${(parseFloat(formData.monto) - parseFloat(formData.montoPagado)).toFixed(2)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Fecha Vencimiento *
                </label>
                <input
                  type="date"
                  required
                  value={formData.fechaVencimiento}
                  onChange={(e) => setFormData({ ...formData, fechaVencimiento: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Fecha Pago</label>
                <input
                  type="date"
                  value={formData.fechaPago}
                  onChange={(e) => setFormData({ ...formData, fechaPago: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Estado *</label>
                <select
                  required
                  value={formData.estado}
                  onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="pendiente">Pendiente</option>
                  <option value="parcial">Pagado Parcial</option>
                  <option value="pagado">Pagado</option>
                  <option value="vencido">Vencido</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Método de Pago</label>
                <select
                  value={formData.metodoPago}
                  onChange={(e) => setFormData({ ...formData, metodoPago: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Seleccionar</option>
                  <option value="efectivo">Efectivo</option>
                  <option value="transferencia">Transferencia</option>
                  <option value="tarjeta">Tarjeta</option>
                  <option value="cheque">Cheque</option>
                </select>
              </div>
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
              disabled={loading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium disabled:opacity-50"
            >
              {loading ? 'Creando...' : 'Crear Cobranza'}
            </button>
          </div>
        </form>
      </div>
    </ProtectedRoute>
  )
}
