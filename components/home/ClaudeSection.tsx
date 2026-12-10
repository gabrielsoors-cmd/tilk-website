import Link from 'next/link'
import { ArrowRight, Lock, Search } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import type { Lang } from '@/lib/home-content'

const T = {
  sv: {
    eyebrow: 'Nytt för Mac',
    title: 'Fråga Claude om dina möten',
    sub: 'Med Tilks tillägg för Claude Desktop kan du fråga i vanlig text vad som sades, vad som beslutades och vad du lovade göra, över alla dina möten på en gång.',
    points: ['Mötena ligger kvar krypterade på din dator', 'Tillägget kan bara läsa, aldrig ändra eller radera', 'Av tills du själv installerar det'],
    example: 'Exempel',
    q: 'Vad beslutade vi om budgeten på styrelsemötet i förra veckan?',
    a: 'Claude söker i dina möten, läser sammanfattningen och svarar med beslutet, vem som ansvarar och när det ska vara klart.',
    cta: 'Läs mer om Claude och Tilk',
    href: '/mcp',
    note: 'Kräver Tilk för Mac, en kopplad telefon, en betald plan och Claude Desktop.',
  },
  en: {
    eyebrow: 'New for Mac',
    title: 'Ask Claude about your meetings',
    sub: 'With the Tilk extension for Claude Desktop you can ask in plain language what was said, what was decided and what you promised to do, across all your meetings at once.',
    points: ['Your meetings stay encrypted on your computer', 'The extension can only read, never change or delete', 'Off until you install it yourself'],
    example: 'Example',
    q: 'What did we decide about the budget at last week’s board meeting?',
    a: 'Claude searches your meetings, reads the summary and answers with the decision, who owns it and when it is due.',
    cta: 'Read more about Claude and Tilk',
    href: '/en/mcp',
    note: 'Requires Tilk for Mac, a paired phone, a paid plan and Claude Desktop.',
  },
}

export default function ClaudeSection({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <section className="px-5 py-16 sm:px-6 sm:py-24">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-ink px-6 py-12 text-white sm:px-12 sm:py-16">
        <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary/40 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-soft">{t.eyebrow}</p>
            <h2 className="mt-3 font-genty text-3xl font-medium text-balance sm:text-5xl">{t.title}</h2>
            <p className="mt-5 text-base text-white/75 sm:text-lg">{t.sub}</p>
            <ul className="mt-7 space-y-3 text-white/85">
              {t.points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <Lock size={18} aria-hidden className="mt-1 shrink-0 text-primary-soft" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Link href={t.href} className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-ink transition-transform hover:-translate-y-0.5">
              {t.cta} <ArrowRight size={18} aria-hidden />
            </Link>
            <p className="mt-4 text-sm text-white/55">{t.note}</p>
          </div>
          <div className="space-y-4" aria-label={t.example}>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{t.example}</p>
            <div className="ml-auto max-w-[92%] rounded-2xl rounded-br-md bg-primary px-5 py-4 text-white sm:max-w-[85%]">{t.q}</div>
            <div className="max-w-[92%] rounded-2xl rounded-bl-md bg-white/10 px-5 py-4 text-white/85 sm:max-w-[85%]">
              <span className="mb-2 flex items-center gap-2 text-sm text-primary-soft"><Search size={16} aria-hidden /> Tilk</span>
              {t.a}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
