const bullets = [
  'Software a la medida con enfoque en negocio y usuarios.',
  'Sprints quincenales con avances claros y medibles.',
  'Arquitectura escalable lista para crecer con tu empresa.',
]

export default function Hero() {
  return (
    <section id="hero" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6 fade-up">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Desarrollador de software a la medida
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
            Construyo productos digitales que convierten ideas en ingresos.
          </h1>
          <p className="text-lg text-slate-600">
            Diseño, desarrollo y acompaño equipos para lanzar soluciones rápidas, seguras y listas
            para escalar. Trabajo con startups y empresas que necesitan resultados claros.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Cotizar
            </a>
            <a
              href="#projects"
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
            >
              Ver proyectos
            </a>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm fade-up" style={{ animationDelay: '120ms' }}>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-slate-500">Especialidad</p>
              <p className="text-2xl font-semibold text-slate-900">MVPs y productos SaaS</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">Tiempo de entrega</p>
              <p className="text-lg text-slate-700">4-10 semanas según alcance</p>
            </div>
            <div className="grid gap-4 rounded-2xl bg-white p-4 text-sm text-slate-600">
              <p>
                “Busco entender tu negocio antes de escribir una sola línea de código. El objetivo
                es que el producto funcione y venda.”
              </p>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Raul Villate
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
