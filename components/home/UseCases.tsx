'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { content, Lang } from '@/lib/home-content'

export default function UseCases({ lang }: { lang: Lang }) {
  const t = content[lang].useCases
  const [active, setActive] = useState(0)
  const tab = t.tabs[active]

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-dark">{t.eyebrow}</p>
          <h2 className="mt-3 font-genty text-3xl font-medium text-ink text-balance sm:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink/70">{t.sub}</p>
        </Reveal>

        <Reveal className="mt-10" delay={0.1}>
          <div role="tablist" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:justify-center sm:px-0">
            {t.tabs.map((x, i) => (
              <button
                key={x.id}
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  i === active ? 'text-white' : 'bg-white text-ink/70 hover:text-ink'
                }`}
              >
                {i === active && (
                  <motion.span layoutId="usecase-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />
                )}
                <span className="relative">{x.tab}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-[28px] bg-white p-6 shadow-card sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={tab.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="grid items-center gap-8 md:grid-cols-2"
              >
                <div>
                  <div className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary-dark">{tab.template}</div>
                  <p className="mt-4 text-lg text-ink/80">{tab.text}</p>
                </div>
                <ul className="space-y-3">
                  {tab.points.map((p, i) => (
                    <motion.li
                      key={p}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.1 }}
                      className="flex items-center gap-3 rounded-2xl bg-cream px-4 py-3.5 font-medium text-ink"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                        <Check size={14} />
                      </span>
                      {p}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
