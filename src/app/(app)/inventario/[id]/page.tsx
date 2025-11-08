'use client'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useRouter, useParams } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function EditarInventarioPage() {
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    nombre: '',
    sku: '',
    precio: '',
    stock: '',
    descripcion: '',
  })
  const [imagenActual, setImagenActual] = useState<any>(null)
  const [nuevaImagen, setNuevaImagen] = useState<File | null>(null)

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await fetch(`/api/inventory-items/${id}`, {
          credentials: 'include',
        })
        const data = await res.json()

        setFormData({
          nombre: data.nombre,
          sku: data.sku,
          precio: data.precio.toString(),
          stock: data.stock.toString(),
          descripcion: data.descripcion || '',
        })
        setImagenActual(data.imagen)
      } catch (error) {
        console.error('Error fetching item:', error)
        alert('Error al cargar el item')
      } finally {
        setLoading(false)
      }
    }

    fetchItem()
  }, [id])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      let imagenId = imagenActual?.id || null

      // Subir nueva imagen si existe
      if (nuevaImagen) {
        const formDataImg = new FormData()
        formDataImg.append('file', nuevaImagen)
        formDataImg.append('alt', formData.nombre)

        const imgRes = await fetch('/api/media', {
          method: 'POST',
          credentials: 'include',
          body: formDataImg,
        })

        if (imgRes.ok) {
          const imgData = await imgRes.json()
          imagenId = imgData.doc.id
        }
      }

      // Actualizar item
      const res = await fetch(`/api/inventory-items/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nombre: formData.nombre,
          sku: formData.sku,
          precio: parseFloat(formData.precio),
          stock: parseInt(formData.stock),
          descripcion: formData.descripcion,
          imagen: imagenId,
        }),
      })

      if (res.ok) {
        alert('Item actualizado correctamente')
        router.push('/inventario')
      } else {
        const error = await res.json()
        alert(`Error: ${error.message || 'No se pudo actualizar el item'}`)
      }
    } catch (error) {
      console.error('Error updating item:', error)
      alert('Error al actualizar el item')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <ProtectedRoute module="inventario" action="canUpdate">
        <div className="flex items-center justify-center min-h-screen">Cargando...</div>
      </ProtectedRoute>
    )
  }

  return (
    <ProtectedRoute module="inventario" action="canUpdate">
      <div className="px-4 py-6">
        <div className="mb-6">
          <button onClick={() => router.back()} className="text-blue-600 hover:text-blue-800">
            ← Volver
          </button>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-6">Editar Item</h1>

        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 max-w-2xl">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nombre *</label>
              <input
                type="text"
                required
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">SKU *</label>
              <input
                type="text"
                required
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Precio *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Stock *</label>
                <input
                  type="number"
                  required
                  value={formData.stock}
                  onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Descripción</label>
              <textarea
                rows={3}
                value={formData.descripcion}
                onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Imagen</label>
              {imagenActual && (
                <div className="mt-2 mb-2">
                  <img
                    src={imagenActual.url}
                    alt={imagenActual.alt}
                    className="h-32 w-32 object-cover rounded border"
                  />
                  <p className="text-sm text-gray-500 mt-1">Imagen actual</p>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setNuevaImagen(e.target.files?.[0] || null)}
                className="mt-1 block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4
                  file:rounded-md file:border-0
                  file:text-sm file:font-semibold
                  file:bg-blue-50 file:text-blue-700
                  hover:file:bg-blue-100"
              />
              {nuevaImagen && (
                <p className="text-sm text-gray-500 mt-1">
                  Nueva imagen seleccionada: {nuevaImagen.name}
                </p>
              )}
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
