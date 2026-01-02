import { useState } from 'react'
import { useTranslation } from 'react-i18next'

const faqs = [
  { questionKey: 'FAQ.Q1', answerKey: 'FAQ.A1' },
  { questionKey: 'FAQ.Q2', answerKey: 'FAQ.A2' },
  { questionKey: 'FAQ.Q3', answerKey: 'FAQ.A3' },
  { questionKey: 'FAQ.Q4', answerKey: 'FAQ.A4' },
  { questionKey: 'FAQ.Q5', answerKey: 'FAQ.A5' },
  { questionKey: 'FAQ.Q6', answerKey: 'FAQ.A6' },
]

export default function FAQ() {
  const { t } = useTranslation()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <section id="faq" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('FAQ.Eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('FAQ.Title')}
          </h2>
        </div>
        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.questionKey} className="rounded-2xl border border-slate-200 bg-white">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-slate-900"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => handleToggle(index)}
                >
                  <span>{t(faq.questionKey)}</span>
                  <span className="text-lg text-slate-500" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${index}`}
                    className="border-t border-slate-200 px-6 py-4 text-sm text-slate-600"
                  >
                    {t(faq.answerKey)}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
