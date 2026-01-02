const plans = [
  {
    name: 'MVP',
    price: 'Desde $2,500',
    description: 'Ideal para validar una idea rapidamente.',
    features: ['Discovery express', 'Prototipo funcional', 'Entrega 4-6 semanas'],
  },
  {
    name: 'Producto',
    price: 'Desde $6,000',
    description: 'Producto completo listo para escalar.',
    features: ['UX/UI detallado', 'Panel admin + analytics', 'Entrega 8-12 semanas'],
  },
  {
    name: 'Mantenimiento',
    price: 'Desde $900/mes',
    description: 'Evolucion continua y soporte.',
    features: ['Sprints mensuales', 'Monitoreo y mejoras', 'Soporte prioritario'],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Como cotizo
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            Planes claros segun tu momento.
          </h2>
          <p className="mt-4 text-slate-600">
            Te explico alcance, entregables y tiempos antes de iniciar.
          </p>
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
                className="mt-8 rounded-full bg-slate-900 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Agendar llamada
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
