import { useTranslation } from 'react-i18next'

type ServiceCard = {
  title: string
  description: string
}

export default function Services() {
  const { t } = useTranslation()
  const cards = t('Services.cards', { returnObjects: true }) as ServiceCard[]
  return (
    <section id="services" className="scroll-mt-24 bg-slate-200 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Services.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Services.title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Services.subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {cards.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
