const testimonials = [
  {
    name: 'Camila R.',
    role: 'Founder, HealthTech',
    quote:
      'Pasamos de idea a MVP en 6 semanas. El roadmap y la ejecucion fueron impecables.',
  },
  {
    name: 'Luis M.',
    role: 'COO, Logistica',
    quote: 'Automatizamos procesos criticos y ahora el equipo opera con metricas claras.',
  },
  {
    name: 'Andrea P.',
    role: 'Head of Product, EdTech',
    quote: 'La comunicacion fue constante y cada sprint entrego valor real.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Testimonios
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            Clientes que recomiendan el proceso.
          </h2>
          <p className="mt-4 text-slate-600">
            Relaciones de largo plazo basadas en claridad y resultados.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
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
