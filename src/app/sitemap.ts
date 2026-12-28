import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { en: `${SITE}/`, 'pt-BR': `${SITE}/pt`, 'x-default': `${SITE}/` }
  return [`${SITE}/`, `${SITE}/pt`].map((url) => ({ url, alternates: { languages } }))
}
