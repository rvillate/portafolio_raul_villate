import { useTranslation } from 'react-i18next'

type FooterLink = {
  id: string
  label: string
}

type SocialLink = {
  label: string
  href: string
  icon?: 'youtube'
}

type SocialIconProps = {
  className?: string
}

const YouTubeIcon = ({ className }: SocialIconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M23.498 6.186a2.986 2.986 0 0 0-2.1-2.111C19.714 3.6 12 3.6 12 3.6s-7.714 0-9.398.475a2.986 2.986 0 0 0-2.1 2.11C0 7.873 0 12 0 12s0 4.127.502 5.814a2.986 2.986 0 0 0 2.1 2.111C4.286 20.4 12 20.4 12 20.4s7.714 0 9.398-.475a2.986 2.986 0 0 0 2.1-2.11C24 16.127 24 12 24 12s0-4.127-.502-5.814zM9.6 15.6V8.4l6.4 3.6-6.4 3.6z" />
  </svg>
)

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
                className="flex items-center gap-2 hover:text-white"
              >
                {item.icon === 'youtube' && (
                  <YouTubeIcon className="size-4 text-red-500" />
                )}
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
