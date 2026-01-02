import { useTranslation } from 'react-i18next'

const testimonials = [
  {
    nameKey: 'Testimonials.Card1.Name',
    roleKey: 'Testimonials.Card1.Role',
    quoteKey: 'Testimonials.Card1.Quote',
  },
  {
    nameKey: 'Testimonials.Card2.Name',
    roleKey: 'Testimonials.Card2.Role',
    quoteKey: 'Testimonials.Card2.Quote',
  },
  {
    nameKey: 'Testimonials.Card3.Name',
    roleKey: 'Testimonials.Card3.Role',
    quoteKey: 'Testimonials.Card3.Quote',
  },
]

export default function Testimonials() {
  const { t } = useTranslation()
  return (
    <section id="testimonials" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Testimonials.Eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Testimonials.Title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Testimonials.Subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.nameKey}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <blockquote className="text-sm text-slate-600">“{t(item.quoteKey)}”</blockquote>
              <figcaption className="mt-6 text-sm font-semibold text-slate-900">
                {t(item.nameKey)}
              </figcaption>
              <p className="text-xs text-slate-500">{t(item.roleKey)}</p>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
