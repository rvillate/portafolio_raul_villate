const services = [
  {
    title: 'Descubrimiento y estrategia',
    description: 'Workshops para definir objetivos, alcance, riesgos y roadmap.',
  },
  {
    title: 'MVP y prototipos',
    description: 'Diseño y desarrollo rápido para validar mercado y usuarios.',
  },
  {
    title: 'Desarrollo full stack',
    description: 'Frontend, backend y APIs robustas enfocadas en performance.',
  },
  {
    title: 'Integraciones y automatización',
    description: 'Conecta CRMs, pagos, analítica y flujos internos.',
  },
  {
    title: 'Auditorías y optimización',
    description: 'Mejora de arquitectura, seguridad y experiencia de usuario.',
  },
  {
    title: 'Soporte evolutivo',
    description: 'Mantenimiento con mejoras continuas y métricas.',
  },
]

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Servicios</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            Soluciones completas para construir y escalar software.
          </h2>
          <p className="mt-4 text-slate-600">
            Trabajo de principio a fin: desde la estrategia hasta el despliegue y la evolución del
            producto.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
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
