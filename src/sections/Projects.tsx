const projects = [
  {
    name: 'Plataforma B2B para logística',
    problem: 'Cotizaciones manuales y tiempos de respuesta de 48h.',
    solution: 'Workflow automatizado con panel de clientes y motor de precios.',
    impact: 'Redujo tiempos a 4h y aumentó conversiones 32%.',
    stack: ['React', 'Node', 'PostgreSQL'],
  },
  {
    name: 'SaaS de gestión académica',
    problem: 'Procesos en hojas de cálculo y baja trazabilidad.',
    solution: 'Dashboard con roles, reportes y automatización de pagos.',
    impact: 'Ahorro de 120 horas/mes y reducción de errores 60%.',
    stack: ['Next.js', 'NestJS', 'Stripe'],
  },
  {
    name: 'Marketplace de servicios técnicos',
    problem: 'Baja visibilidad y coordinación con proveedores.',
    solution: 'App web con matching y seguimiento en tiempo real.',
    impact: 'Incremento del ticket promedio en 24%.',
    stack: ['React', 'Firebase', 'Tailwind'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Proyectos</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            Resultados medibles en productos reales.
          </h2>
          <p className="mt-4 text-slate-600">
            Cada proyecto parte de un problema de negocio y termina con impacto medible.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-700">Problema:</span> {project.problem}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">Solucion:</span> {project.solution}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">Impacto:</span> {project.impact}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                {['Demo', 'Case Study', 'GitHub'].map((label) => (
                  <a
                    key={label}
                    href="#"
                    onClick={(event) => event.preventDefault()}
                    className="rounded-full border border-slate-200 px-4 py-2 text-slate-600 transition hover:border-slate-300 hover:text-slate-900"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
