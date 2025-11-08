'use client'
import { useEffect, useState } from 'react'

export const usePermissions = () => {
  const [permissions, setPermissions] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch('/api/users/me', {
          credentials: 'include',
        })

        if (!res.ok) {
          setLoading(false)
          return
        }

        const data = await res.json()
        setUser(data.user)

        if (data.user?.role === 'admin') {
          setPermissions({
            inventario: { canRead: true, canCreate: true, canUpdate: true, canDelete: true },
            ventas: { canRead: true, canCreate: true, canUpdate: true, canDelete: true },
            cobranzas: { canRead: true, canCreate: true, canUpdate: true, canDelete: true },
          })
        } else if (data.user) {
          const permsRes = await fetch(`/api/permissions?where[user][equals]=${data.user.id}`, {
            credentials: 'include',
          })

          if (permsRes.ok) {
            const permsData = await permsRes.json()
            setPermissions(permsData.docs?.[0] || {})
          } else {
            console.error('No se pudieron cargar permisos')
            setPermissions({})
          }
        }
      } catch (error) {
        console.error('Error fetching permissions:', error)
        setPermissions({})
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [])

  return { user, permissions, loading }
}
