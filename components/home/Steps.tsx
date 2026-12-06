'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '@/components/motion/Reveal'
import { content, Lang } from '@/lib/home-content'

export default function Steps({ lang }: { lang: Lang }) {
  const t = content[lang].steps
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="hur" className="bg-ink px-4 py-20 text-white sm:px-6 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">{t.eyebrow}</p>
          <h2 className="mt-3 font-genty text-3xl font-medium text-balance sm:text-5xl">{t.title}</h2>
        </Reveal>

        <div ref={ref} className="relative mt-14 pl-12 sm:pl-16">
          <div aria-hidden className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-white/15 sm:left-[27px]" />
          <motion.div aria-hidden style={{ height }} className="absolute left-[19px] top-2 w-0.5 bg-primary sm:left-[27px]" />
          <ol className="space-y-12 sm:space-y-16">
            {t.items.map((s, i) => (
              <Reveal as="li" key={s.t} delay={0.05} className="relative">
                <span className="absolute -left-12 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-primary font-genty text-lg font-semibold text-white ring-8 ring-ink sm:-left-16 sm:h-14 sm:w-14 sm:text-2xl">
                  {i + 1}
                </span>
                <h3 className="font-genty text-2xl font-medium sm:text-3xl">{s.t}</h3>
                <p className="mt-2 text-base text-white/70 sm:text-lg">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
