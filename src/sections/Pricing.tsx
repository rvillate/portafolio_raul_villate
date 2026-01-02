import { useTranslation } from 'react-i18next'

type PricingPlan = {
  name: string
  price: string
  description: string
  features: string[]
}

export default function Pricing() {
  const { t } = useTranslation()
  const plans = t('Pricing.plans', { returnObjects: true }) as PricingPlan[]
  return (
    <section id="pricing" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Pricing.eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Pricing.title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Pricing.subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-slate-900">{plan.name}</h3>
                <p className="text-2xl font-semibold text-slate-900">{plan.price}</p>
                <p className="text-sm text-slate-600">{plan.description}</p>
              </div>
              <ul className="mt-6 space-y-2 text-sm text-slate-600">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className="mt-8 rounded-full bg-slate-900 px-4 py-2 text-center text-sm font-semibold !text-white transition hover:bg-slate-800"
              >
                {t('Pricing.button')}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
