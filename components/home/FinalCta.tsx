'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import CtaButton from '@/components/motion/CtaButton'
import Reveal from '@/components/motion/Reveal'
import { content, Lang } from '@/lib/home-content'
import { APP_STORE_URL } from '@/lib/plans'

export default function FinalCta({ lang }: { lang: Lang }) {
  const t = content[lang].final
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 80])
  const demoHref = `mailto:gabriel@tilk.app?subject=${encodeURIComponent(t.demoSubject)}&body=${encodeURIComponent(t.demoBody)}`
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink px-5 py-24 text-center text-white sm:px-6 sm:py-32">
      <motion.div aria-hidden style={{ y: y1 }} className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-primary/40 blur-3xl" />
      <motion.div aria-hidden style={{ y: y2 }} className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />
      <Reveal className="relative mx-auto max-w-2xl">
        <Image src="/images/tilk-icon.svg" alt="" width={56} height={56} className="mx-auto mb-6 animate-float brightness-0 invert" />
        <h2 className="font-genty text-4xl font-medium text-balance sm:text-6xl">{t.title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">{t.sub}</p>
        <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <CtaButton href={APP_STORE_URL} variant="light">{t.cta}</CtaButton>
          <a
            href={demoHref}
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-4 text-base font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10"
          >
            {t.demo}
          </a>
          <a href={lang === 'en' ? '/en/pricing' : '/pricing'} className="rounded-full px-7 py-4 text-base font-semibold text-white/85 underline-offset-4 hover:text-white hover:underline">
            {t.cta2}
          </a>
        </div>
      </Reveal>
    </section>
  )
}
