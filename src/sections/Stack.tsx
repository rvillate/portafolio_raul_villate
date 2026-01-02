const stack = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Tailwind', 'Next.js'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'NestJS', 'PostgreSQL', 'Prisma'],
  },
  {
    category: 'DevOps',
    items: ['Docker', 'CI/CD', 'Vercel', 'AWS'],
  },
  {
    category: 'Data',
    items: ['Metabase', 'Segment', 'Analytics', 'BigQuery'],
  },
]

export default function Stack() {
  return (
    <section id="stack" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Stack</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            Tecnologias modernas y probadas.
          </h2>
          <p className="mt-4 text-slate-600">
            Selecciono herramientas segun tus objetivos de negocio, no solo por tendencia.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {stack.map((group) => (
            <div key={group.category} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-900">{group.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
