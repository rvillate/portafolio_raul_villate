import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const NAV_ITEMS = [
  { id: 'hero', labelKey: 'Nav.Home' },
  { id: 'services', labelKey: 'Nav.Services' },
  { id: 'projects', labelKey: 'Nav.Projects' },
  { id: 'process', labelKey: 'Nav.Process' },
  { id: 'stack', labelKey: 'Nav.Stack' },
  { id: 'testimonials', labelKey: 'Nav.Testimonials' },
  { id: 'pricing', labelKey: 'Nav.Pricing' },
  { id: 'faq', labelKey: 'Nav.FAQ' },
  { id: 'contact', labelKey: 'Nav.Contact' },
  { id: 'footer', labelKey: 'Nav.Footer' },
]

function getSections() {
  return NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
    (section): section is HTMLElement => Boolean(section),
  )
}

export default function Navbar() {
  const { t } = useTranslation()
  const [activeId, setActiveId] = useState('hero')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const sections = getSections()
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.1 },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  const handleNavClick = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/80 text-white backdrop-blur">
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
        aria-label={t('Nav.Aria')}
      >
        <a href="#hero" className="flex items-center gap-2 text-white">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-lg">
            ∿
          </span>
          <span className="text-sm font-semibold tracking-wide">{t('Nav.Brand')}</span>
        </a>

        <div className="hidden items-center gap-2 text-white lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleNavClick}
                aria-current={isActive ? 'page' : undefined}
                className={[
                  'rounded-full px-3 py-1.5 text-sm font-medium text-white transition',
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-white/80 hover:bg-white/10 hover:text-white',
                ].join(' ')}
              >
                {t(item.labelKey)}
              </a>
            )
          })}
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-full border border-white/20 p-2 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
          aria-label={mobileOpen ? t('Nav.CloseMenu') : t('Nav.OpenMenu')}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span className="text-lg">{mobileOpen ? '✕' : '☰'}</span>
        </button>
      </nav>

      {mobileOpen && (
        <div id="mobile-menu" className="border-t border-white/10 bg-slate-900/95 text-white lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={[
                    'rounded-lg px-3 py-2 text-sm font-medium text-white transition',
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white',
                  ].join(' ')}
                >
                  {t(item.labelKey)}
                </a>
              )
            })}
          </div>
        </div>
      )}
    </header>
  )
}
