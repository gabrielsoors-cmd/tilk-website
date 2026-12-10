import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import type { LegalDoc as Doc, Block } from '@/lib/legal-content'

const LINK_RE = /(https?:\/\/[^\s]+[^\s.,;)]|[\w.+-]+@[\w-]+\.[\w.-]*\w|tilk\.app\/[\w\-\/.]*\w)/g

/** Turns URLs, e-mail addresses and tilk.app paths in plain text into links. */
function rich(text: string, lang: 'sv' | 'en'): React.ReactNode[] {
  return text.split(LINK_RE).map((part, i) => {
    if (i % 2 === 0) return part
    const href = part.startsWith('http') ? part : part.includes('@') ? `mailto:${part}` : (lang === 'en' ? `/en${part.slice('tilk.app'.length)}` : part.slice('tilk.app'.length))
    return (
      <a key={i} href={href} className="font-medium text-primary-dark underline underline-offset-2 break-words">{part}</a>
    )
  })
}

function renderBlock(b: Block, i: number, lang: 'sv' | 'en') {
  if ('p' in b) return <p key={i} className="mb-4 leading-relaxed text-gray-600">{rich(b.p, lang)}</p>
  if ('h3' in b) return <h3 key={i} className="mb-3 mt-8 text-xl font-bold text-gray-900 sm:text-2xl">{b.h3}</h3>
  if ('ul' in b)
    return (
      <ul key={i} className="mb-4 ml-4 list-disc space-y-2 pl-4 text-gray-600">
        {b.ul.map((x, j) => (<li key={j}>{rich(x, lang)}</li>))}
      </ul>
    )
  return (
    <div key={i} className="mb-4 overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm text-gray-600">
        <thead>
          <tr>{b.table.head.map((h) => (<th key={h} className="border-b border-gray-200 px-3 py-2 font-semibold text-gray-900">{h}</th>))}</tr>
        </thead>
        <tbody>
          {b.table.rows.map((r, j) => (
            <tr key={j}>{r.map((c, k) => (<td key={k} className="border-b border-gray-100 px-3 py-2 align-top">{rich(c, lang)}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function LegalPage({ doc, lang }: { doc: Doc; lang: 'sv' | 'en' }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <div className="prose prose-primary mx-auto max-w-4xl rounded-[28px] bg-white p-6 shadow-card sm:p-12">
          <h1 className="mb-6 font-genty text-3xl font-medium text-gray-900 sm:text-5xl">{doc.title}</h1>
          <p className="mb-12 text-base text-gray-500 sm:text-lg"><strong>{doc.updatedLabel} {doc.updated}</strong></p>
          {doc.sections.map((s) => (
            <section key={s.h} className="mb-12">
              <h2 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">{s.h}</h2>
              {s.blocks.map((b, i) => renderBlock(b, i, lang))}
            </section>
          ))}
        </div>
      </main>
      <Footer lang={lang} />
    </>
  )
}
