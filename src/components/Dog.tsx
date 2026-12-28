'use client'
import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import poster from '@/img/dog.webp'

/** Static render first (it is the LCP image); the 3D model replaces it once the page is idle. */
export function Dog({ alt }: { alt: string }) {
  const stage = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = stage.current
    if (!el) return
    const connection = (navigator as { connection?: { saveData?: boolean } }).connection
    if (connection?.saveData) return

    let dispose: (() => void) | undefined
    let cancelled = false
    const start = async () => {
      try {
        const { mountDog } = await import('@/lib/dog-scene')
        if (cancelled) return
        const cleanup = await mountDog(el, () => cancelled)
        if (cancelled) return cleanup()
        dispose = cleanup
        setReady(true)
      } catch {
        // No WebGL or the model failed to load: the static image stays.
      }
    }
    const schedule = () => {
      if (cancelled) return
      if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 3000 })
      else setTimeout(start, 600)
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })

    return () => {
      cancelled = true
      window.removeEventListener('load', schedule)
      dispose?.()
    }
  }, [])

  return (
    <div className="dog" data-ready={ready}>
      <Image src={poster} alt={alt} preload fetchPriority="high" sizes="(min-width: 64rem) 34rem, 100vw" />
      <div ref={stage} className="dog-stage" aria-hidden="true" />
    </div>
  )
}
