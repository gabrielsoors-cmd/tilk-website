'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import PhoneMock from '@/components/home/PhoneMock'
import CtaButton from '@/components/motion/CtaButton'
import { content, Lang } from '@/lib/home-content'
import { APP_STORE_URL } from '@/lib/plans'

export default function Hero({ lang }: { lang: Lang }) {
  const t = content[lang].hero
  const reduce = useReducedMotion()
  // The headline is plain HTML (no opacity animation) so it paints immediately; only secondary parts animate.
  const rise = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const } }

  return (
    <section className="relative overflow-hidden px-4 pb-8 pt-24 sm:px-6 sm:pb-24 sm:pt-36">
      <div aria-hidden className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-primary/20 blur-3xl animate-blob" />
      <div aria-hidden className="absolute -left-32 top-1/2 h-[360px] w-[360px] rounded-full bg-primary/10 blur-3xl animate-blob [animation-delay:-6s]" />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(27,23,48,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 lg:gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <motion.p {...rise(0)} className="mb-4 font-genty text-xl italic text-primary-dark sm:text-2xl">
            {t.eyebrow}
          </motion.p>
          <h1 className="font-genty text-[2.4rem] font-medium leading-[1.05] text-ink text-balance sm:text-6xl lg:text-7xl">
            {t.h1a}
            <br />
            <span className="relative inline-block text-primary">
              {t.h1b}
              <svg aria-hidden viewBox="0 0 300 12" className="absolute -bottom-1 left-0 h-3 w-full" preserveAspectRatio="none">
                <motion.path
                  d="M2 8 C 60 2, 130 12, 190 6 S 270 4, 298 7"
                  fill="none"
                  stroke="#7867B4"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.7, ease: 'easeInOut' }}
                />
              </svg>
            </span>
          </h1>
          <motion.p {...rise(0.15)} className="mx-auto mt-4 max-w-xl text-base sm:mt-6 sm:text-lg text-ink/70 sm:text-xl lg:mx-0">
            {t.sub}
          </motion.p>
          <motion.div {...rise(0.3)} className="mt-6 flex flex-col sm:mt-9 items-stretch justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
            <CtaButton href={APP_STORE_URL}>{t.cta}</CtaButton>
            <span className="hidden sm:contents">
              <CtaButton href="#funktioner" variant="ghost" external={false}>
                {t.cta2}
              </CtaButton>
            </span>
          </motion.div>
          <motion.ul {...rise(0.45)} className="mt-5 flex flex-wrap sm:mt-7 justify-center gap-x-5 gap-y-2 text-sm text-ink/70 lg:justify-start">
            {t.micro.map((m) => (
              <li key={m} className="flex items-center gap-1.5">
                <Check size={16} className="text-primary" /> {m}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          className="max-h-[260px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)] sm:max-h-[330px] lg:max-h-none lg:overflow-visible lg:[mask-image:none]"
          initial={reduce ? false : { y: 30, scale: 0.96 }}
          animate={{ y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <PhoneMock lang={lang} />
        </motion.div>
      </div>
    </section>
  )
}
