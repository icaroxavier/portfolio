import type { Metadata } from 'next'
import { LINKS, SITE, education, jobs, projects, ui, type Lang } from './content'

const path = (lang: Lang) => (lang === 'en' ? '/' : '/pt')

export function buildMetadata(lang: Lang): Metadata {
  return {
    metadataBase: new URL(SITE),
    title: ui.title[lang],
    description: ui.description[lang],
    authors: [{ name: 'Ícaro Xavier', url: SITE }],
    alternates: {
      canonical: path(lang),
      languages: { en: '/', 'pt-BR': '/pt', 'x-default': '/' },
    },
    openGraph: {
      type: 'profile',
      firstName: 'Ícaro',
      lastName: 'Xavier',
      username: 'icaroxavier',
      siteName: 'Ícaro Xavier',
      url: path(lang),
      title: ui.title[lang],
      description: ui.description[lang],
      locale: lang === 'en' ? 'en_US' : 'pt_BR',
      alternateLocale: lang === 'en' ? 'pt_BR' : 'en_US',
    },
    twitter: { card: 'summary_large_image', creator: '@icaroxavierdev' },
    robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
  }
}

export function jsonLd(lang: Lang) {
  const person = { '@id': `${SITE}/#person` }
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE + path(lang),
    name: ui.title[lang],
    inLanguage: lang === 'en' ? 'en' : 'pt-BR',
    mainEntity: {
      '@type': 'Person',
      ...person,
      name: 'Ícaro Xavier',
      alternateName: ['Icaro Xavier', 'Icaro Gabriel'],
      jobTitle: jobs[0].role[lang],
      description: ui.description[lang],
      url: SITE,
      image: 'https://github.com/icaroxavier.png',
      address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressCountry: 'BR' },
      worksFor: { '@type': 'Organization', name: 'BMO' },
      affiliation: { '@type': 'CollegeOrUniversity', name: education[0].school },
      alumniOf: education.slice(1).map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
      knowsAbout: [
        'Java',
        'Spring',
        'C#',
        '.NET',
        'Node.js',
        'SQL',
        'PostgreSQL',
        'React',
        'TypeScript',
        'Next.js',
        'AWS',
        'Capital markets',
        'Fintech',
      ],
      knowsLanguage: ['pt-BR', 'en', 'es'],
      sameAs: [LINKS.linkedin, LINKS.github, LINKS.x],
    },
    hasPart: projects.map((p) => ({
      '@type': 'CreativeWork',
      name: p.name,
      ...(p.href && { url: p.href }),
      description: p.about[lang],
      creator: person,
    })),
  }
}
