import Link from 'next/link'
import { MapPin, ShieldCheck, Smartphone } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { content, Lang } from '@/lib/home-content'

const ICONS = [Smartphone, MapPin, ShieldCheck]

export default function DataTrust({ lang }: { lang: Lang }) {
  const t = content[lang].data
  return (
    <section className="px-5 py-6 sm:px-6 sm:py-10">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-primary px-6 py-14 text-white sm:px-14 sm:py-20">
        <div aria-hidden className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-blob" />
        <div aria-hidden className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-ink/20 blur-3xl animate-blob [animation-delay:-8s]" />
        <div className="relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-white/80">{t.eyebrow}</p>
            <h2 className="mt-3 font-genty text-3xl font-medium text-balance sm:text-5xl">{t.title}</h2>
            <p className="mt-4 text-lg text-white/85">{t.sub}</p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6">
            {t.items.map((it, i) => {
              const Icon = ICONS[i]
              return (
                <Reveal key={it.t} delay={i * 0.1}>
                  <div className="h-full rounded-[24px] bg-white/12 p-6 ring-1 ring-white/25 backdrop-blur transition-transform duration-300 hover:-translate-y-1">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-primary-dark">
                      <Icon size={22} />
                    </span>
                    <h3 className="mt-4 font-genty text-xl font-medium">{it.t}</h3>
                    <p className="mt-1.5 text-white/85">{it.d}</p>
                  </div>
                </Reveal>
              )
            })}
          </div>
          <div className="mt-8 text-center">
            <Link href={lang === 'en' ? '/en/privacy' : '/privacy'} className="text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80">
              {t.link}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
