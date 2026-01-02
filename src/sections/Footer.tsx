import { useTranslation } from 'react-i18next'

const links = [
  { id: 'hero', labelKey: 'Nav.Home' },
  { id: 'services', labelKey: 'Nav.Services' },
  { id: 'projects', labelKey: 'Nav.Projects' },
  { id: 'process', labelKey: 'Nav.Process' },
  { id: 'stack', labelKey: 'Nav.Stack' },
  { id: 'testimonials', labelKey: 'Nav.Testimonials' },
  { id: 'pricing', labelKey: 'Nav.Pricing' },
  { id: 'faq', labelKey: 'Nav.FAQ' },
  { id: 'contact', labelKey: 'Nav.Contact' },
]

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer id="footer" className="scroll-mt-24 border-t border-slate-200 bg-slate-900 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">{t('Footer.Title')}</p>
            <p className="mt-2 text-sm text-slate-300">{t('Footer.Description')}</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-slate-200">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-full border border-white/10 px-3 py-1 transition hover:border-white/30 hover:text-white"
              >
                {t(link.labelKey)}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <span>{t('Footer.Rights')}</span>
          <div className="flex gap-4">
            <a href="#" onClick={(event) => event.preventDefault()} className="hover:text-white">
              {t('Footer.Social.LinkedIn')}
            </a>
            <a href="#" onClick={(event) => event.preventDefault()} className="hover:text-white">
              {t('Footer.Social.GitHub')}
            </a>
            <a href="#" onClick={(event) => event.preventDefault()} className="hover:text-white">
              {t('Footer.Social.Behance')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
