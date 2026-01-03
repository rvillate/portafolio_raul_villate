import { useTranslation } from 'react-i18next'

type FooterLink = {
  id: string
  label: string
}

type SocialLink = {
  label: string
  href: string
}

export default function Footer() {
  const { t } = useTranslation()
  const links = t('Footer.links', { returnObjects: true }) as FooterLink[]
  const socials = t('Footer.social', { returnObjects: true }) as SocialLink[]
  const isExternalLink = (href: string) => href.startsWith('http')
  return (
    <footer id="footer" className="scroll-mt-24 border-t border-slate-200 bg-slate-900 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-semibold text-white">{t('Footer.title')}</p>
            <p className="mt-2 text-sm text-slate-300">{t('Footer.description')}</p>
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
          <span>{t('Footer.rights')}</span>
          <div className="flex gap-4">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={isExternalLink(item.href) ? '_blank' : undefined}
                rel={isExternalLink(item.href) ? 'noreferrer' : undefined}
                className="hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
