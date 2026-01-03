import { useTranslation } from 'react-i18next'

type ProjectLink = {
  label: string
  href: string
}

type ProjectCard = {
  name: string
  problem: string
  solution: string
  impact: string
  stack: string[]
  links?: ProjectLink[]
}

export default function Projects() {
  const { t } = useTranslation()
  const cards = t('Projects.cards', { returnObjects: true }) as ProjectCard[]
  return (
    <section id="projects" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Projects.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Projects.title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Projects.subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {cards.map((project) => (
            <article
              key={project.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-700">{t('Projects.labels.problem')}</span>{' '}
                    {project.problem}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">{t('Projects.labels.solution')}</span>{' '}
                    {project.solution}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">{t('Projects.labels.impact')}</span>{' '}
                    {project.impact}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {project.links && project.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3 text-sm">
                  {project.links.map((link) => (
                    <a
                      key={`${project.name}-${link.href}`}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-slate-200 px-4 py-2 text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
