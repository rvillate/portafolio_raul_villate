import { useEffect, useMemo } from 'react'
import Prism from 'prismjs'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-csharp'
import 'prismjs/themes/prism-tomorrow.css'

type CodePreviewProps = {
  language: string
  code: string
}

const languageMap: Record<string, string> = {
  ts: 'typescript',
  tsx: 'tsx',
  typescript: 'typescript',
  js: 'javascript',
  jsx: 'jsx',
  javascript: 'javascript',
  csharp: 'csharp',
  'c#': 'csharp',
}

export default function CodePreview({ language, code }: CodePreviewProps) {
  const languageKey = useMemo(() => {
    const normalized = language.trim().toLowerCase()
    return languageMap[normalized] ?? normalized
  }, [language])

  useEffect(() => {
    Prism.highlightAll()
  }, [code, languageKey])

  return (
    <section id="code-preview" className="scroll-mt-24 bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-sm">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-slate-200">
            <span className="font-semibold uppercase tracking-[0.2em]">{language}</span>
            <span className="rounded-full bg-white/10 px-3 py-1">Code preview</span>
          </div>
          <pre className="overflow-x-auto p-4 text-sm">
            <code className={`language-${languageKey}`}>{code}</code>
          </pre>
        </div>
      </div>
    </section>
  )
}
