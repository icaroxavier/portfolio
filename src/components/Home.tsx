import Image from 'next/image'
import {
  EMAIL,
  LINKS,
  courses,
  early,
  education,
  jobs,
  languages,
  projects,
  results,
  ui,
  type Lang,
  type Project,
} from '@/lib/content'
import { jsonLd } from '@/lib/seo'
import { Dog } from './Dog'
import { Stack } from './Stack'

function month(value: string, lang: Lang) {
  const [year, m] = value.split('-').map(Number)
  const name = new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : 'pt-BR', { month: 'short', timeZone: 'UTC' })
    .format(new Date(Date.UTC(year, m - 1, 1)))
    .replace('.', '')
  return `${name} ${year}`
}

function ProjectLinks({ project, lang }: { project: Project; lang: Lang }) {
  if (!project.href && !project.code) return null
  return (
    <p className="mt-2 flex flex-wrap gap-x-6">
      {project.href && (
        <a className="link" href={project.href}>
          {ui.visit[lang]}
          <span className="sr-only">: {project.name}</span>
        </a>
      )}
      {project.code && (
        <a className="link" href={project.code}>
          {ui.code[lang]}
          <span className="sr-only">: {project.name}</span>
        </a>
      )}
    </p>
  )
}

export function Home({ lang }: { lang: Lang }) {
  const [featured, ...others] = projects
  const nav = [
    ['#work', ui.workTitle[lang]],
    ['#projects', ui.projectsTitle[lang]],
    ['#contact', ui.navContact[lang]],
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)).replace(/</g, '\\u003c') }}
      />
      <a href="#results" className="skip">
        {ui.skip[lang]}
      </a>

      <header className="sea">
        <div className="wrap flex items-center justify-between gap-x-8 py-4">
          <span className="font-semibold max-sm:hidden">Ícaro Xavier</span>
          <nav aria-label={ui.navLabel[lang]} className="flex flex-1 items-center gap-x-5 sm:justify-end sm:gap-x-7">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="navlink">
                {label}
              </a>
            ))}
            {lang === 'en' ? (
              <a href="/pt" lang="pt-BR" hrefLang="pt-BR" className="navlink max-sm:ml-auto">
                <abbr title="Português">PT</abbr>
              </a>
            ) : (
              <a href="/" lang="en" hrefLang="en" className="navlink max-sm:ml-auto">
                <abbr title="English">EN</abbr>
              </a>
            )}
          </nav>
        </div>
      </header>

      <main>
        <div className="sea">
          <section className="wrap hero">
            <div>
              <h1 className="display">{ui.headline[lang]}</h1>
              <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">{ui.intro[lang]}</p>
              <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                <a className="button" href={EMAIL ? `mailto:${EMAIL}` : LINKS.linkedin}>
                  {EMAIL ? ui.emailMe[lang] : ui.messageMe[lang]}
                </a>
                <a className="link" href={LINKS.github}>
                  {ui.seeCode[lang]}
                </a>
              </p>
            </div>
            <Dog alt={ui.dogAlt[lang]} />
          </section>
        </div>

        <section id="results" className="wrap section" aria-labelledby="results-title">
          <h2 id="results-title" className="title">
            {ui.resultsTitle[lang]}
          </h2>
          <p className="mt-4 max-w-[36rem] text-lg text-soft">{ui.resultsIntro[lang]}</p>
          <ul className="results">
            {results.map((r) => (
              <li key={r.where.en}>
                <Stack gone={r.gone} />
                <div>
                  <p className="text-xl leading-snug font-semibold text-balance">{r.value[lang]}</p>
                  <p className="mt-1.5 text-soft">{r.where[lang]}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="wrap section" aria-labelledby="work-title">
          <h2 id="work-title" className="title">
            {ui.workTitle[lang]}
          </h2>
          <ol className="mt-10">
            {jobs.map((job, i) => (
              <li key={job.company} className="job">
                <div>
                  <h3 className="company">{job.company}</h3>
                  <p className="mt-2 text-soft">
                    <time dateTime={job.start}>{month(job.start, lang)}</time>
                    {lang === 'en' ? ' to ' : ' a '}
                    {job.end ? (
                      <time dateTime={job.end}>{month(job.end, lang)}</time>
                    ) : lang === 'en' ? (
                      'now'
                    ) : (
                      'hoje'
                    )}
                  </p>
                  <p className="text-soft">{job.place[lang]}</p>
                </div>
                <div>
                  <p className="text-lg font-semibold">{job.role[lang]}</p>
                  <p className="mt-1 max-w-[42rem]">{job.summary[lang]}</p>
                  <details className="mt-2" open={i === 0}>
                    <summary>
                      {ui.what[lang]}
                      <span className="sr-only">: {job.company}</span>
                    </summary>
                    <ul className="did">
                      {job.did[lang].map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <p className="mt-4 max-w-[42rem] text-soft">{job.stack}.</p>
                  </details>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="projects" className="wrap section" aria-labelledby="projects-title">
          <h2 id="projects-title" className="title">
            {ui.projectsTitle[lang]}
          </h2>
          <article className="featured">
            <Image
              src={featured.image}
              alt={featured.alt[lang]}
              sizes="(min-width: 64rem) 44rem, 92vw"
              className="shot"
            />
            <div>
              <h3 className="company">{featured.name}</h3>
              <p className="mt-3">{featured.about[lang]}</p>
              <ProjectLinks project={featured} lang={lang} />
            </div>
          </article>
          <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {others.map((p) => (
              <article key={p.name}>
                <Image src={p.image} alt={p.alt[lang]} sizes="(min-width: 48rem) 36rem, 92vw" className="shot crop" />
                <h3 className="mt-4 text-xl font-semibold">{p.name}</h3>
                <p className="mt-1.5">{p.about[lang]}</p>
                <ProjectLinks project={p} lang={lang} />
              </article>
            ))}
          </div>
          <h3 className="mt-16 text-xl font-semibold">{ui.earlier[lang]}</h3>
          <ul className="mt-2 grid gap-x-8 gap-y-3 md:grid-cols-2">
            {early.map((p) => (
              <li key={p.name}>
                <a className="link" href={p.href}>
                  {p.name}
                </a>
                <p className="max-w-[34rem] text-soft">{p.about[lang]}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="wrap section grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <section>
            <h2 className="title">{ui.studyTitle[lang]}</h2>
            <ul className="mt-8 grid gap-6">
              {education.map((e) => (
                <li key={e.school}>
                  <h3 className="text-lg font-semibold">{e.school}</h3>
                  <p>{e.degree[lang]}</p>
                  <p className="text-soft">{e.years}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-lg font-semibold">{ui.coursesTitle[lang]}</h3>
            <p className="max-w-[36rem]">{courses[lang]}</p>
            <h3 className="mt-6 text-lg font-semibold">{ui.languagesTitle[lang]}</h3>
            <p>{languages[lang]}</p>
          </section>
          <section>
            <h2 className="title">{ui.offTitle[lang]}</h2>
            <Image
              src="https://github.com/icaroxavier.png"
              alt={ui.photoAlt[lang]}
              width={176}
              height={176}
              className="mt-8 rounded-2xl"
            />
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed">{ui.off[lang]}</p>
          </section>
        </div>
      </main>

      <footer id="contact" className="sea">
        <div className="wrap py-20 lg:py-28">
          <h2 className="display max-w-[14ch]">{ui.contactTitle[lang]}</h2>
          <ul className="mt-8 flex flex-wrap gap-x-8 text-lg">
            {EMAIL && (
              <li>
                <a className="link" href={`mailto:${EMAIL}`}>
                  {EMAIL}
                </a>
              </li>
            )}
            <li>
              <a className="link" href={LINKS.linkedin} rel="me">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="link" href={LINKS.whatsapp}>
                WhatsApp
              </a>
            </li>
            <li>
              <a className="link" href={LINKS.github} rel="me">
                GitHub
              </a>
            </li>
            <li>
              <a className="link" href={LINKS.x} rel="me">
                X
              </a>
            </li>
          </ul>
          <p className="mt-14">
            © {new Date().getFullYear()} Ícaro Xavier. {ui.location[lang]}.
          </p>
        </div>
      </footer>
    </>
  )
}
