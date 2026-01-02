import { useTranslation } from 'react-i18next'

const steps = [
  { titleKey: 'Process.Step1.Title', descriptionKey: 'Process.Step1.Description' },
  { titleKey: 'Process.Step2.Title', descriptionKey: 'Process.Step2.Description' },
  { titleKey: 'Process.Step3.Title', descriptionKey: 'Process.Step3.Description' },
  { titleKey: 'Process.Step4.Title', descriptionKey: 'Process.Step4.Description' },
  { titleKey: 'Process.Step5.Title', descriptionKey: 'Process.Step5.Description' },
  { titleKey: 'Process.Step6.Title', descriptionKey: 'Process.Step6.Description' },
]

export default function Process() {
  const { t } = useTranslation()
  return (
    <section id="process" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Process.Eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">{t('Process.Title')}</h2>
          <p className="mt-4 text-slate-600">{t('Process.Subtitle')}</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {steps.map((step, index) => (
            <div
              key={step.titleKey}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-semibold text-white">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900">{t(step.titleKey)}</h3>
                <p className="mt-2 text-sm text-slate-600">{t(step.descriptionKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
