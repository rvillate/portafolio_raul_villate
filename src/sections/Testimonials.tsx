import { useTranslation } from 'react-i18next'

type TestimonialCard = {
  name: string
  role: string
  quote: string
}

export default function Testimonials() {
  const { t } = useTranslation()
  const cards = t('Testimonials.cards', { returnObjects: true }) as TestimonialCard[]
  return (
    <section id="testimonials" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Testimonials.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Testimonials.title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Testimonials.subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {cards.map((item) => (
            <figure
              key={item.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <blockquote className="text-sm text-slate-600">“{item.quote}”</blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-slate-900">
                {item.name}
              </figcaption>
              <p className="text-xs text-slate-500">{item.role}</p>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
