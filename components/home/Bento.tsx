import Link from 'next/link'
import { Mic, Watch, FileText, LayoutTemplate, PenLine, ScanLine, Laptop, MonitorSmartphone, Sparkles, type LucideIcon } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import Spotlight from '@/components/motion/Spotlight'
import { content, Lang } from '@/lib/home-content'

const ICONS: Record<string, LucideIcon> = {
  dictate: Mic,
  watch: Watch,
  pdf: FileText,
  templates: LayoutTemplate,
  notes: PenLine,
  agenda: ScanLine,
  mac: Laptop,
  computer: MonitorSmartphone,
  mcp: Sparkles,
}

function Visual({ k }: { k: string }) {
  switch (k) {
    case 'dictate':
      return (
        <div className="flex h-12 items-end gap-1" aria-hidden>
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} className="w-1.5 origin-bottom rounded-full bg-primary/70 animate-wave" style={{ height: `${35 + ((i * 29) % 65)}%`, animationDelay: `${i * 0.07}s` }} />
          ))}
        </div>
      )
    case 'watch':
      return (
        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-ink" aria-hidden>
          <span className="absolute inset-0 rounded-2xl bg-primary/40 animate-ring" />
          <span className="relative h-4 w-4 rounded-full bg-red-500" />
        </div>
      )
    case 'pdf':
      return (
        <div className="flex gap-2" aria-hidden>
          {['#7867B4', '#2F7D6B', '#C2603B', '#3B5BDB'].map((c, i) => (
            <span key={c} className="h-12 w-9 rounded-md bg-white shadow-card animate-float" style={{ borderTop: `8px solid ${c}`, animationDelay: `${i * 0.4}s` }} />
          ))}
        </div>
      )
    case 'templates':
      return (
        <div className="relative h-12 w-24" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className="absolute h-10 w-16 rounded-lg border border-primary/20 bg-white shadow-card transition-transform duration-500 group-hover:translate-x-[var(--dx)]" style={{ left: i * 12, top: i * 2, ['--dx' as string]: `${i * 6}px`, zIndex: i }} />
          ))}
        </div>
      )
    case 'notes':
      return (
        <div className="flex flex-wrap gap-1.5" aria-hidden>
          {['00:12', '★', '00:31', '03:07'].map((x, i) => (
            <span key={x} className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary-dark animate-float" style={{ animationDelay: `${i * 0.35}s` }}>
              {x}
            </span>
          ))}
        </div>
      )
    case 'mac':
      return (
        <div className="flex items-center gap-2" aria-hidden>
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink/15 bg-white text-sm font-semibold text-ink shadow-[0_3px_0_rgba(27,23,48,0.18)] animate-key">fn</span>
          <span className="h-5 w-0.5 bg-primary animate-pulse" />
          <span className="h-1.5 w-10 rounded-full bg-ink/10" />
        </div>
      )
    case 'computer':
      return (
        <div className="relative flex h-12 w-28 items-center justify-between" aria-hidden>
          <span className="h-10 w-6 rounded-md border-2 border-ink/70 bg-white" />
          <span className="absolute left-8 right-8 top-1/2 h-px bg-primary/30" />
          <span className="absolute left-8 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary animate-transfer" />
          <span className="h-9 w-12 rounded-md border-2 border-ink/70 bg-white" />
        </div>
      )
    case 'mcp':
      return (
        <div className="flex flex-col gap-1.5" aria-hidden>
          {[88, 60, 76].map((w, i) => (
            <span key={i} className={`h-1.5 rounded-full ${i === 1 ? 'bg-primary animate-pulse' : 'bg-ink/10'}`} style={{ width: `${w * 0.8}px` }} />
          ))}
        </div>
      )
    default:
      return (
        <div className="relative h-12 w-20 overflow-hidden rounded-lg border border-primary/20 bg-white" aria-hidden>
          <div className="space-y-1.5 p-2">
            {[100, 70, 85].map((w, i) => (
              <div key={i} className="h-1.5 rounded-full bg-ink/10" style={{ width: `${w}%` }} />
            ))}
          </div>
          <span className="absolute inset-x-0 h-0.5 bg-primary shadow-[0_0_10px_2px_rgba(120,103,180,0.7)] animate-scan" />
        </div>
      )
  }
}

export default function Bento({ lang }: { lang: Lang }) {
  const t = content[lang].bento
  return (
    <section id="funktioner" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-dark">{t.eyebrow}</p>
          <h2 className="mt-3 font-genty text-3xl font-medium text-ink text-balance sm:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink/70">{t.sub}</p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {t.items.map((it, i) => {
            const Icon = ICONS[it.k]
            return (
              <Reveal key={it.k} delay={(i % 3) * 0.08}>
                <Spotlight className="h-full rounded-[24px] border border-ink/10 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:p-7">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                      <Icon size={22} />
                    </span>
                    <Visual k={it.k} />
                  </div>
                  <h3 className="mt-5 font-genty text-2xl font-medium text-ink">{it.t}</h3>
                  <p className="mt-2 text-base text-ink/70">{it.d}</p>
                  {'href' in it && it.href && (
                    <Link href={it.href} className="mt-3 inline-block text-sm font-semibold text-primary-dark underline underline-offset-4">
                      {lang === 'en' ? 'Read more' : 'Läs mer'}
                    </Link>
                  )}
                </Spotlight>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
