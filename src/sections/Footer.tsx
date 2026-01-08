import { useTranslation } from 'react-i18next'

type FooterLink = {
  id: string
  label: string
}

type SocialLink = {
  label: string
  href: string
  icon?: 'youtube' | 'github'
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
const GitHubIcon = ({ className }: SocialIconProps) => (
  <svg
    aria-hidden="true"
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
  >
    <path d="M12 0.296c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387 0.6 0.113 0.82-0.258 0.82-0.577 0-0.285-0.01-1.04-0.016-2.04-3.338 0.724-4.042-1.61-4.042-1.61-0.546-1.387-1.333-1.757-1.333-1.757-1.09-0.745 0.083-0.729 0.083-0.729 1.205 0.084 1.84 1.237 1.84 1.237 1.07 1.834 2.809 1.304 3.495 0.997 0.108-0.776 0.418-1.304 0.762-1.604-2.665-0.303-5.466-1.332-5.466-5.93 0-1.31 0.469-2.381 1.236-3.221-0.124-0.303-0.536-1.523 0.117-3.176 0 0 1.008-0.322 3.301 1.23 0.957-0.266 1.983-0.399 3.003-0.404 1.02 0.005 2.047 0.138 3.006 0.404 2.291-1.552 3.297-1.23 3.297-1.23 0.655 1.653 0.243 2.873 0.119 3.176 0.77 0.84 1.235 1.911 1.235 3.221 0 4.61-2.807 5.624-5.479 5.921 0.43 0.372 0.823 1.103 0.823 2.222 0 1.606-0.014 2.896-0.014 3.286 0 0.319 0.216 0.694 0.825 0.576 4.765-1.589 8.199-6.084 8.199-11.386 0-6.627-5.373-12-12-12z" />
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
                {item.icon === 'github' && (
                  <GitHubIcon className="size-4" />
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
