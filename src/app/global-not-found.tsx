import type { Metadata } from 'next'
import { Document } from '@/components/Document'
import { ui } from '@/lib/content'

export const metadata: Metadata = { title: '404, Ícaro Xavier', robots: { index: false } }

export default function NotFound() {
  return (
    <Document lang="en">
      <main className="wrap grid min-h-svh content-center gap-6">
        <h1 className="display">{ui.notFound.en}</h1>
        <p lang="pt-BR">{ui.notFound.pt}</p>
        <p className="flex flex-wrap gap-x-6">
          <a className="link" href="/">Go to the home page</a>
          <a className="link" href="/pt" lang="pt-BR">Ir para o início</a>
        </p>
      </main>
    </Document>
  )
}
