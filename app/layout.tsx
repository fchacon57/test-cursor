import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Shampoo para Perros - Cuidado Natural y Suave',
  description: 'Descubre nuestro shampoo natural para perros. Formulado con ingredientes suaves que cuidan el pelaje y la piel de tu mejor amigo.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
