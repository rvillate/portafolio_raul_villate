import { useState } from 'react'

const faqs = [
  {
    question: '¿Con que tecnologias trabajas?',
    answer: 'React, TypeScript, Node, Postgres y servicios cloud segun el caso.',
  },
  {
    question: '¿Puedes integrarte con mi equipo?',
    answer: 'Si, trabajo como extension del equipo con comunicacion diaria.',
  },
  {
    question: '¿Como defines el alcance?',
    answer: 'Realizamos discovery para priorizar lo que genera mayor impacto.',
  },
  {
    question: '¿Entregas codigo y propiedad?',
    answer: 'Si. El codigo fuente y la documentacion quedan en tu repositorio.',
  },
  {
    question: '¿Que necesito para iniciar?',
    answer: 'Una idea clara del problema y un responsable de negocio.',
  },
  {
    question: '¿Ofreces soporte continuo?',
    answer: 'Si, con planes mensuales para evolucionar y monitorear.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index))
  }

  return (
    <section id="faq" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-900">
            Respuestas rapidas a preguntas comunes.
          </h2>
        </div>
        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-slate-900"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => handleToggle(index)}
                >
                  <span>{faq.question}</span>
                  <span className="text-lg text-slate-500" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${index}`}
                    className="border-t border-slate-200 px-6 py-4 text-sm text-slate-600"
                  >
                    {faq.answer}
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
