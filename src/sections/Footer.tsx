const links = [
  { id: 'hero', label: 'Inicio' },
  { id: 'services', label: 'Servicios' },
  { id: 'projects', label: 'Proyectos' },
  { id: 'process', label: 'Proceso' },
  { id: 'stack', label: 'Stack' },
  { id: 'testimonials', label: 'Testimonios' },
  { id: 'pricing', label: 'Cotizar' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contacto' },
]

export default function Footer() {
  return (
    <footer id="footer" className="scroll-mt-24 border-t border-slate-200 bg-slate-900 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">Software a la medida</p>
            <p className="mt-2 text-sm text-slate-300">
              Desarrollador de software a la medida para equipos que buscan impacto real.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-200">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-full border border-white/10 px-3 py-1 transition hover:border-white/30 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <span>© 2026 Raul Villate. Todos los derechos reservados.</span>
          <div className="flex gap-4">
            <a href="#" onClick={(event) => event.preventDefault()} className="hover:text-white">
              LinkedIn
            </a>
            <a href="#" onClick={(event) => event.preventDefault()} className="hover:text-white">
              GitHub
            </a>
            <a href="#" onClick={(event) => event.preventDefault()} className="hover:text-white">
              Behance
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
