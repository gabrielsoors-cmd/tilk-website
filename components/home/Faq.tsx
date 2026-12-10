'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { content, Lang } from '@/lib/home-content'

export default function Faq({ lang }: { lang: Lang }) {
  const t = content[lang].faq
  const [open, setOpen] = useState<number | null>(0)
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } })),
  }
  return (
    <section className="px-5 py-20 sm:px-6 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <h2 className="text-center font-genty text-3xl font-medium text-ink sm:text-5xl">{t.title}</h2>
        </Reveal>
        <div className="mt-10 space-y-3">
          {t.items.map((it, i) => {
            const isOpen = open === i
            return (
              <Reveal key={it.q} delay={i * 0.04}>
                <div className={`overflow-hidden rounded-2xl border bg-white transition-colors ${isOpen ? 'border-primary/50' : 'border-ink/10'}`}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-ink sm:px-6 sm:py-5 sm:text-lg"
                  >
                    {it.q}
                    <motion.span animate={{ rotate: isOpen ? 45 : 0 }} transition={{ duration: 0.25 }} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary-dark">
                      <Plus size={18} />
                    </motion.span>
                  </button>
                  <div>
                    {(
                      <motion.div
                        initial={false}
                        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                        style={{ overflow: 'hidden' }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-5 pb-5 text-ink/75 sm:px-6">
                          {it.a}
                          {'link' in it && it.link && (
                            <>
                              {' '}
                              <Link href={it.link.href} className="font-semibold text-primary-dark underline underline-offset-4">
                                {it.link.label}
                              </Link>
                            </>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
