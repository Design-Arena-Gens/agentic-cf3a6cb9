import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Client Finder AI - Digital Products & Social Media',
  description: 'AI-powered tool to find and contact potential clients in digital products and social media business niches',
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
