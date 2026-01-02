import { useTranslation } from 'react-i18next'

const stack = [
  {
    categoryKey: 'Stack.Category1',
    itemKeys: ['Stack.Category1.Item1', 'Stack.Category1.Item2', 'Stack.Category1.Item3', 'Stack.Category1.Item4'],
  },
  {
    categoryKey: 'Stack.Category2',
    itemKeys: ['Stack.Category2.Item1', 'Stack.Category2.Item2', 'Stack.Category2.Item3', 'Stack.Category2.Item4'],
  },
  {
    categoryKey: 'Stack.Category3',
    itemKeys: ['Stack.Category3.Item1', 'Stack.Category3.Item2', 'Stack.Category3.Item3', 'Stack.Category3.Item4'],
  },
  {
    categoryKey: 'Stack.Category4',
    itemKeys: ['Stack.Category4.Item1', 'Stack.Category4.Item2', 'Stack.Category4.Item3', 'Stack.Category4.Item4'],
  },
]

export default function Stack() {
  const { t } = useTranslation()
  return (
    <section id="stack" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            {t('Stack.Eyebrow')}
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            {t('Stack.Title')}
          </h2>
          <p className="mt-4 text-slate-600">{t('Stack.Subtitle')}</p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {stack.map((group) => (
            <div key={group.categoryKey} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="text-lg font-semibold text-slate-900">{t(group.categoryKey)}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.itemKeys.map((itemKey) => (
                  <span
                    key={itemKey}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600"
                  >
                    {t(itemKey)}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
