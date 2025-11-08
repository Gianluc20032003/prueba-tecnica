'use client'
import { usePermissions } from '@/hooks/usePermissions'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export const ProtectedRoute = ({
  children,
  module,
  action = 'canRead',
}: {
  children: React.ReactNode
  module?: string
  action?: string
}) => {
  const { user, permissions, loading } = usePermissions()
  const router = useRouter()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push('/login')
      } else if (module && !permissions?.[module]?.[action]) {
        router.push('/unauthorized')
      }
    }
  }, [user, permissions, loading, module, action, router])

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Cargando...</div>
  }

  if (!user || (module && !permissions?.[module]?.[action])) {
    return null
  }

  return <>{children}</>
}
