import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fuji Tour Guide - Logo Design',
  description: 'Premium Mt. Fuji tour service with Toyota Vellfire and Alphard',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
