'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import CtaButton from '@/components/motion/CtaButton'
import { content, Lang } from '@/lib/home-content'
import { APP_STORE_URL } from '@/lib/plans'

const COLORS = ['#7867B4', '#2F7D6B', '#C2603B', '#3B5BDB', '#1B1730']

export default function PdfShowcase({ lang }: { lang: Lang }) {
  const t = content[lang].pdf
  const [color, setColor] = useState(COLORS[0])

  return (
    <section className="overflow-hidden px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-dark">{t.eyebrow}</p>
          <h2 className="mt-3 font-genty text-3xl font-medium text-ink text-balance sm:text-5xl">{t.title}</h2>
          <p className="mt-4 text-lg text-ink/70">{t.sub}</p>

          <div className="mt-8">
            <div className="mb-3 text-sm font-semibold text-ink">{t.colors}</div>
            <div className="flex gap-3">
              {COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  aria-label={c}
                  aria-pressed={color === c}
                  className="relative h-11 w-11 rounded-full transition-transform duration-200 hover:scale-110 active:scale-95"
                  style={{ background: c }}
                >
                  {color === c && (
                    <motion.span layoutId="pdf-ring" className="absolute -inset-1.5 rounded-full border-2" style={{ borderColor: c }} transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9">
            <CtaButton href={APP_STORE_URL}>{t.cta}</CtaButton>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-sm [perspective:1200px]">
            <div aria-hidden className="absolute -inset-6 rounded-[40px] opacity-30 blur-2xl transition-colors duration-500" style={{ background: color }} />
            <motion.div
              whileHover={{ rotateY: -6, rotateX: 4 }}
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
              className="relative rotate-1 rounded-2xl bg-white p-6 shadow-2xl shadow-ink/10 sm:p-7"
            >
              <div className="h-2 w-full rounded-full transition-colors duration-500" style={{ background: color }} />
              <div className="mt-5 flex items-start justify-between">
                <div>
                  <div className="font-genty text-2xl font-medium text-ink">{t.docTitle}</div>
                  <div className="mt-0.5 text-xs text-ink/60">{t.docMeta}</div>
                </div>
                <div className="flex h-11 min-w-11 items-center justify-center rounded-xl border-2 border-dashed px-2 text-[10px] font-semibold uppercase transition-colors duration-500" style={{ borderColor: color, color }}>
                  {t.company}
                </div>
              </div>

              <div className="mt-6 text-[11px] font-bold uppercase tracking-wider transition-colors duration-500" style={{ color }}>
                {t.decisions}
              </div>
              <ul className="mt-2 space-y-2 text-[13px] text-ink">
                {t.d.map((x) => (
                  <li key={x} className="flex gap-2">
                    <Check size={15} className="mt-0.5 shrink-0 transition-colors duration-500" style={{ color }} />
                    {x}
                  </li>
                ))}
              </ul>

              <div className="mt-6 text-[11px] font-bold uppercase tracking-wider transition-colors duration-500" style={{ color }}>
                {t.actions}
              </div>
              <ul className="mt-2 space-y-2">
                {t.a.map(([task, who, due]) => (
                  <li key={task} className="flex items-center gap-2 text-[13px] text-ink">
                    <span className="h-4 w-4 shrink-0 rounded border-2 transition-colors duration-500" style={{ borderColor: color }} />
                    <span className="flex-1">
                      {task} <span className="text-ink/50">· {who}</span>
                    </span>
                    <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold text-white transition-colors duration-500" style={{ background: color }}>
                      {due}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-ink/10 pt-3 text-center text-[10px] text-ink/40">{t.example}</div>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
