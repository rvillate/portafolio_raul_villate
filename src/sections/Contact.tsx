import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

type FormState = {
  name: string
  email: string
  company: string
  message: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

type ContactButton = {
  label: string
  href: string
}

const initialState: FormState = {
  name: '',
  email: '',
  company: '',
  message: '',
}

export default function Contact() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const buttons = t('Contact.buttons', { returnObjects: true }) as ContactButton[]
  const isExternalLink = (href: string) => href.startsWith('http')

  const validate = (data: FormState) => {
    const nextErrors: FormErrors = {}
    if (!data.name.trim()) nextErrors.name = t('Contact.errors.nameRequired')
    if (!data.email.trim()) {
      nextErrors.email = t('Contact.errors.emailRequired')
    } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
      nextErrors.email = t('Contact.errors.emailInvalid')
    }
    if (!data.message.trim()) nextErrors.message = t('Contact.errors.messageRequired')
    return nextErrors
  }

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors = validate(formData)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      setFormData(initialState)
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-slate-200 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
              {t('Contact.eyebrow')}
            </p>
            <h2 className="text-3xl font-semibold text-slate-900">
              {t('Contact.title')}
            </h2>
            <p className="text-slate-600">{t('Contact.subtitle')}</p>
            <div className="flex flex-wrap gap-3">
              {buttons.map((button) => (
                <a
                  key={button.label}
                  href={button.href}
                  target={isExternalLink(button.href) ? '_blank' : undefined}
                  rel={isExternalLink(button.href) ? 'noreferrer' : undefined}
                  className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
                >
                  {button.label}
                </a>
              ))}
            </div>
            {submitted && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {t('Contact.success')}
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
            aria-label={t('Contact.form.aria')}
          >
            <div className="grid gap-4">
              <label className="text-sm font-semibold text-slate-700">
                {t('Contact.form.name')}
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(event) => handleChange('name', event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                  required
                />
                {errors.name && (
                  <span id="name-error" className="mt-2 block text-xs text-rose-600">
                    {errors.name}
                  </span>
                )}
              </label>
              <label className="text-sm font-semibold text-slate-700">
                {t('Contact.form.email')}
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={(event) => handleChange('email', event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  required
                />
                {errors.email && (
                  <span id="email-error" className="mt-2 block text-xs text-rose-600">
                    {errors.email}
                  </span>
                )}
              </label>
              <label className="text-sm font-semibold text-slate-700">
                {t('Contact.form.company')}
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={(event) => handleChange('company', event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
                />
              </label>
              <label className="text-sm font-semibold text-slate-700">
                {t('Contact.form.message')}
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={(event) => handleChange('message', event.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                  required
                />
                {errors.message && (
                  <span id="message-error" className="mt-2 block text-xs text-rose-600">
                    {errors.message}
                  </span>
                )}
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              {t('Contact.form.submit')}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
