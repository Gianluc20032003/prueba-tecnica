import type { Metadata } from 'next'
import './global.css'

export const metadata: Metadata = {
  title: 'Sistema de Inventario',
  description: 'Sistema de gestión con Payload CMS',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
