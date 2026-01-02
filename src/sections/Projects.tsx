import { useTranslation } from 'react-i18next'

const projects = [
  {
    nameKey: 'Projects.Card1.Name',
    problemKey: 'Projects.Card1.Problem',
    solutionKey: 'Projects.Card1.Solution',
    impactKey: 'Projects.Card1.Impact',
    stackKeys: ['Projects.Card1.Stack1', 'Projects.Card1.Stack2', 'Projects.Card1.Stack3'],
  },
  {
    nameKey: 'Projects.Card2.Name',
    problemKey: 'Projects.Card2.Problem',
    solutionKey: 'Projects.Card2.Solution',
    impactKey: 'Projects.Card2.Impact',
    stackKeys: ['Projects.Card2.Stack1', 'Projects.Card2.Stack2', 'Projects.Card2.Stack3'],
  },
  {
    nameKey: 'Projects.Card3.Name',
    problemKey: 'Projects.Card3.Problem',
    solutionKey: 'Projects.Card3.Solution',
    impactKey: 'Projects.Card3.Impact',
    stackKeys: ['Projects.Card3.Stack1', 'Projects.Card3.Stack2', 'Projects.Card3.Stack3'],
  },
]

export default function Projects() {
  const { t } = useTranslation()
  return (
    <section id="projects" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Projects.Eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Projects.Title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Projects.Subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.nameKey}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">{t(project.nameKey)}</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-700">{t('Projects.Label.Problem')}</span>{' '}
                    {t(project.problemKey)}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">{t('Projects.Label.Solution')}</span>{' '}
                    {t(project.solutionKey)}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">{t('Projects.Label.Impact')}</span>{' '}
                    {t(project.impactKey)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stackKeys.map((techKey) => (
                    <span
                      key={techKey}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600"
                    >
                      {t(techKey)}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                {['Projects.Button.Demo', 'Projects.Button.CaseStudy', 'Projects.Button.GitHub'].map((labelKey) => (
                  <a
                    key={labelKey}
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    className="rounded-full border border-slate-200 px-4 py-2 text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                  >
                    {t(labelKey)}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
