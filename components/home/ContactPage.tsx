import Image from 'next/image'
import { Mail, Briefcase } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Reveal from '@/components/motion/Reveal'
import Spotlight from '@/components/motion/Spotlight'
import FinalCta from '@/components/home/FinalCta'
import type { Lang } from '@/lib/home-content'

const T = {
  sv: {
    h1: 'Hör av dig',
    sub: 'Frågor om appen, priser eller ett företagsavtal? Skriv till oss så hjälper vi dig.',
    imgAlt: 'Ett lugnt samtal vid kaffebordet efter ett möte',
    cards: [
      { i: Mail, t: 'Allmänna frågor', d: 'Appen, priser, funktioner och teknisk support.', mail: 'contact@tilk.app' },
      { i: Briefcase, t: 'Företag och Enterprise', d: 'Offert, demo, organisationer och avtal.', mail: 'enterprise@tilk.app' },
    ],
    social: 'Följ oss',
    socialSub: 'Uppdateringar och tips om Tilk.',
  },
  en: {
    h1: 'Get in touch',
    sub: 'Questions about the app, pricing or a company agreement? Write to us and we will help.',
    imgAlt: 'A calm conversation at the coffee table after a meeting',
    cards: [
      { i: Mail, t: 'General questions', d: 'The app, pricing, features and technical support.', mail: 'contact@tilk.app' },
      { i: Briefcase, t: 'Business and Enterprise', d: 'Quotes, demos, organisations and agreements.', mail: 'enterprise@tilk.app' },
    ],
    social: 'Follow us',
    socialSub: 'Updates and tips about Tilk.',
  },
}

const SOCIAL = [
  { href: 'https://instagram.com/tilk.app', label: 'Instagram' },
  { href: 'https://facebook.com/Tilk', label: 'Facebook' },
  { href: 'https://threads.net/@tilk.app', label: 'Threads' },
]

export default function ContactPage({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-4 pb-14 pt-28 sm:px-6 sm:pb-20 sm:pt-36">
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div className="text-center lg:text-left">
              <h1 className="font-genty text-4xl font-medium text-ink text-balance sm:text-6xl">{t.h1}</h1>
              <p className="mx-auto mt-5 max-w-xl text-lg text-ink/70 sm:text-xl lg:mx-0">{t.sub}</p>
            </div>
            <div className="mx-auto max-w-[280px] sm:max-w-sm lg:max-w-none">
              <Image src="/images/tilk-kontakt-kaffebord.webp" alt={t.imgAlt} width={1122} height={1402} priority sizes="(max-width: 1024px) 384px, 520px" className="w-full animate-floatSlow rounded-[32px] shadow-2xl shadow-primary/20" />
            </div>
          </div>
        </section>

        <section className="px-4 pb-20 sm:px-6 sm:pb-28">
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            {t.cards.map((c, i) => (
              <Reveal key={c.mail} delay={i * 0.1}>
                <Spotlight className="h-full rounded-[24px] border border-ink/10 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                    <c.i size={24} />
                  </span>
                  <h2 className="mt-5 font-genty text-2xl font-medium text-ink">{c.t}</h2>
                  <p className="mt-2 text-ink/70">{c.d}</p>
                  <a href={`mailto:${c.mail}`} className="mt-5 inline-block break-all text-lg font-semibold text-primary-dark underline-offset-4 hover:underline">
                    {c.mail}
                  </a>
                </Spotlight>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-10 max-w-4xl text-center">
            <h2 className="font-genty text-2xl font-medium text-ink">{t.social}</h2>
            <p className="mt-1 text-ink/70">{t.socialSub}</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:border-primary/50">
                  {s.label}
                </a>
              ))}
            </div>
          </Reveal>
        </section>

        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
