import Link from 'next/link'
import { Check } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import CtaButton from '@/components/motion/CtaButton'
import { content, Lang } from '@/lib/home-content'
import { APP_STORE_URL } from '@/lib/plans'

export default function Pricing({ lang, compact = false }: { lang: Lang; compact?: boolean }) {
  const t = content[lang].pricing
  const base = lang === 'en' ? '/en' : ''
  return (
    <section id="priser" className="scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary-dark">{t.eyebrow}</p>
          <h2 className="mt-3 font-genty text-3xl font-medium text-ink text-balance sm:text-5xl">{t.title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-ink/70">{t.sub}</p>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {t.plans.map((p, i) => {
            const href = p.href === 'app' ? APP_STORE_URL : p.href === 'enterprise' ? `${base}/enterprise` : '#'
            const popular = 'popular' in p && p.popular
            return (
              <Reveal key={p.name} delay={i * 0.1} className="h-full">
                <div className={`relative h-full rounded-[28px] transition-transform duration-300 hover:-translate-y-1.5 ${popular ? 'shadow-glow' : ''}`}>
                  {popular && (
                    <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[28px]">
                      <span className="absolute inset-[-100%] animate-spinSlow bg-[conic-gradient(from_0deg,#7867B4,#F8EDDD,#7867B4,#5A4A96,#7867B4)]" />
                    </div>
                  )}
                  <div className={`relative flex h-full flex-col rounded-[26px] p-7 ${popular ? 'm-[2px] bg-white' : 'border border-ink/10 bg-white'}`}>
                    {popular && (
                      <span className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white shadow-md">{t.popular}</span>
                    )}
                    <div className="font-genty text-2xl font-medium text-ink">{p.name}</div>
                    <div className="mt-3 flex flex-wrap items-baseline gap-x-1">
                      <span className="whitespace-nowrap font-genty text-4xl font-medium text-ink sm:text-5xl">{p.price}</span>
                      {'per' in p && p.per && <span className="text-ink/60">{t.per}</span>}
                    </div>
                    <div className="mt-1 text-sm text-ink/70">{p.note}</div>
                    <ul className="mt-6 flex-1 space-y-3">
                      {p.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-[15px] text-ink">
                          <Check size={18} className="mt-0.5 shrink-0 text-primary" /> {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8">
                      <CtaButton href={href} external={p.href === 'app'} variant={popular ? 'primary' : 'ghost'} className="w-full">
                        {p.cta}
                      </CtaButton>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal className="mt-8 text-center text-ink/70">
          <p>{t.basic}</p>
          {compact && (
            <Link href={`${base}/pricing`} className="mt-2 inline-block font-semibold text-primary-dark underline underline-offset-4">
              {t.more}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  )
}
