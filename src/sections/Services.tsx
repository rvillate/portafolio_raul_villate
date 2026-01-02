import { useTranslation } from 'react-i18next'

const services = [
  { titleKey: 'Services.Card1.Title', descriptionKey: 'Services.Card1.Description' },
  { titleKey: 'Services.Card2.Title', descriptionKey: 'Services.Card2.Description' },
  { titleKey: 'Services.Card3.Title', descriptionKey: 'Services.Card3.Description' },
  { titleKey: 'Services.Card4.Title', descriptionKey: 'Services.Card4.Description' },
  { titleKey: 'Services.Card5.Title', descriptionKey: 'Services.Card5.Description' },
  { titleKey: 'Services.Card6.Title', descriptionKey: 'Services.Card6.Description' },
]

export default function Services() {
  const { t } = useTranslation()
  return (
    <section id="services" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Services.Eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Services.Title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Services.Subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.titleKey}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-slate-900">{t(service.titleKey)}</h3>
              <p className="mt-2 text-sm text-slate-600">{t(service.descriptionKey)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
