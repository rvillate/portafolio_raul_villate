import { useTranslation } from 'react-i18next'

type HeroHighlights = {
  specialtyLabel: string
  specialtyValue: string
  deliveryLabel: string
  deliveryValue: string
}

type HeroQuote = {
  text: string
  name: string
}

type HeroBullet = {
  title: string
  link?: string
}

export default function Hero() {
  const { t } = useTranslation()
  const bullets = t('Hero.bullets', { returnObjects: true }) as HeroBullet[]
  const highlights = t('Hero.highlights', { returnObjects: true }) as HeroHighlights
  const quote = t('Hero.quote', { returnObjects: true }) as HeroQuote
  const bulletLinkLabel = t('Hero.bulletLinkLabel')
  const isExternalLink = (href: string) => href.startsWith('http')
  return (
    <section id="hero" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6 fade-up">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Hero.eyebrow')}
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-slate-900 sm:text-5xl">
            {t('Hero.title')}
          </h1>
          <p className="text-lg text-slate-600">{t('Hero.subtitle')}</p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold !text-white transition hover:bg-slate-800"
            >
              {t('Hero.cta.primary')}
            </a>
            <a
              href="#projects"
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
            >
              {t('Hero.cta.secondary')}
            </a>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {bullets.map((item) => {
              const link = item.link?.trim()
              const isExternal = link ? isExternalLink(link) : false
              return (
                <li key={item.title} className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span>
                    {item.title}
                    {link ? (
                      <a
                        href={link}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        className="ml-2 text-xs font-semibold uppercase tracking-[0.2em] bg-red-400 hover:bg-red-500 p-0.5 hover:p-1 rounded !text-white transition-all"
                      >
                        {bulletLinkLabel}
                      </a>
                    ) : null}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm fade-up" style={{ animationDelay: '120ms' }}>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-semibold text-slate-500">{highlights.specialtyLabel}</p>
              <p className="text-2xl font-semibold text-slate-900">{highlights.specialtyValue}</p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">{highlights.deliveryLabel}</p>
              <p className="text-lg text-slate-700">{highlights.deliveryValue}</p>
            </div>
            <div className="grid gap-4 rounded-2xl bg-white p-4 text-sm text-slate-600">
              <p>{quote.text}</p>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                {quote.name}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
