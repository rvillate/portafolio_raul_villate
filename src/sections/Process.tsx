const steps = [
  {
    title: 'Diagnostico',
    description: 'Entrevistas y analisis del negocio, usuarios y competencia.',
  },
  {
    title: 'Definicion de alcance',
    description: 'Priorizacion de funcionalidades y roadmap de entregas.',
  },
  {
    title: 'Prototipo',
    description: 'Wireframes y UX para validar flujos antes de construir.',
  },
  {
    title: 'Desarrollo',
    description: 'Construccion iterativa con demos quincenales.',
  },
  {
    title: 'Calidad',
    description: 'Testing, performance y seguridad antes del lanzamiento.',
  },
  {
    title: 'Evolucion',
    description: 'Monitoreo, mejoras continuas y nuevas funcionalidades.',
  },
]

export default function Process() {
  return (
    <section id="process" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Proceso</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">Un camino claro para avanzar.</h2>
          <p className="mt-4 text-slate-600">
            Un proceso transparente para que sepas que se esta construyendo en cada etapa.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
