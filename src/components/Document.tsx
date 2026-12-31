import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Archivo } from 'next/font/google'
import Script from 'next/script'
import type { ReactNode } from 'react'
import '@/app/globals.css'

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-archivo', display: 'swap' })
const GA = 'G-1T7PJKTWL8'

export function Document({ lang, children }: { lang: 'en' | 'pt-BR'; children: ReactNode }) {
  return (
    <html lang={lang} className={archivo.variable}>
      <body>
        {children}
        {process.env.VERCEL_ENV === 'production' && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA}`} strategy="lazyOnload" />
            <Script id="ga" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA}');`}
            </Script>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
