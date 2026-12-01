import CountUp from '@/components/motion/CountUp'
import Reveal from '@/components/motion/Reveal'
import { content, Lang } from '@/lib/home-content'

export default function ProofStats({ lang }: { lang: Lang }) {
  const c = content[lang]
  const items = [...c.proof, ...c.proof]
  return (
    <section className="border-y border-ink/10 bg-white/60">
      {/* marquee */}
      <div className="relative overflow-hidden py-5 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
          {items.map((p, i) => (
            <span key={i} className="flex items-center gap-10 text-sm font-medium text-ink/70 sm:text-base">
              {p}
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
          ))}
        </div>
      </div>
      {/* stats */}
      <div className="mx-auto grid max-w-4xl grid-cols-3 gap-4 border-t border-ink/10 px-4 py-10 text-center sm:px-6 sm:py-14">
        {c.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}>
            <div className="font-genty text-4xl font-medium text-primary sm:text-6xl">
              <CountUp to={s.n} />
              {s.unit && <span className="ml-1 text-xl sm:text-3xl">{s.unit}</span>}
            </div>
            <div className="mx-auto mt-2 max-w-[10rem] text-xs text-ink/70 sm:text-base">{s.label}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
