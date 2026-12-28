import type { ReactNode } from 'react'
import type { Viewport } from 'next'
import { Document } from '@/components/Document'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata('pt')
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#a9d8d0' },
    { media: '(prefers-color-scheme: dark)', color: '#0f4548' },
  ],
}

export default function Layout({ children }: { children: ReactNode }) {
  return <Document lang="pt-BR">{children}</Document>
}
