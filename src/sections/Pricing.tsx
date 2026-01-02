import { useTranslation } from 'react-i18next'

const plans = [
  {
    nameKey: 'Pricing.Plan1.Name',
    priceKey: 'Pricing.Plan1.Price',
    descriptionKey: 'Pricing.Plan1.Description',
    featureKeys: ['Pricing.Plan1.Feature1', 'Pricing.Plan1.Feature2', 'Pricing.Plan1.Feature3'],
  },
  {
    nameKey: 'Pricing.Plan2.Name',
    priceKey: 'Pricing.Plan2.Price',
    descriptionKey: 'Pricing.Plan2.Description',
    featureKeys: ['Pricing.Plan2.Feature1', 'Pricing.Plan2.Feature2', 'Pricing.Plan2.Feature3'],
  },
  {
    nameKey: 'Pricing.Plan3.Name',
    priceKey: 'Pricing.Plan3.Price',
    descriptionKey: 'Pricing.Plan3.Description',
    featureKeys: ['Pricing.Plan3.Feature1', 'Pricing.Plan3.Feature2', 'Pricing.Plan3.Feature3'],
  },
]

export default function Pricing() {
  const { t } = useTranslation()
  return (
    <section id="pricing" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Pricing.Eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Pricing.Title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Pricing.Subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.nameKey}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-slate-900">{t(plan.nameKey)}</h3>
                <p className="text-2xl font-semibold text-slate-900">{t(plan.priceKey)}</p>
                <p className="text-sm text-slate-600">{t(plan.descriptionKey)}</p>
              </div>
              <ul className="mt-6 space-y-2 text-sm text-slate-600">
                {plan.featureKeys.map((featureKey) => (
                  <li key={featureKey} className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    {t(featureKey)}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-8 rounded-full bg-slate-900 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                {t('Pricing.Button')}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
