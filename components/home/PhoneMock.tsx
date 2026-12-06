'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Square, FileText, Watch } from 'lucide-react'

type Lang = 'sv' | 'en'

const T = {
  sv: {
    title: 'Styrelsemöte',
    rec: 'Spelar in',
    proc1: 'Transkriberar…',
    proc2: 'Skriver sammanfattning…',
    done: 'Klart',
    decisions: 'Beslut',
    d1: 'Årsavgiften fastställs',
    d2: 'Fönsterbytet godkänns',
    actions: 'Åtgärder',
    a1: 'Boka offert',
    a2: 'Skicka kallelse',
    example: 'Exempel',
    chipPdf: 'PDF klar',
    chipWatch: 'Från Apple Watch',
  },
  en: {
    title: 'Board meeting',
    rec: 'Recording',
    proc1: 'Transcribing…',
    proc2: 'Writing summary…',
    done: 'Done',
    decisions: 'Decisions',
    d1: 'Annual fee is set',
    d2: 'Window renovation approved',
    actions: 'Action items',
    a1: 'Book a quote',
    a2: 'Send the notice',
    example: 'Example',
    chipPdf: 'PDF ready',
    chipWatch: 'From Apple Watch',
  },
}

const BARS = 26

function Wave() {
  return (
    <div className="flex h-14 items-center justify-center gap-[3px]" aria-hidden>
      {Array.from({ length: BARS }).map((_, i) => (
        <span
          key={i}
          className="w-[3px] rounded-full bg-primary origin-center animate-wave"
          style={{
            height: `${30 + ((i * 37) % 70)}%`,
            animationDelay: `${(i % 9) * 0.11}s`,
            animationDuration: `${0.9 + (i % 5) * 0.15}s`,
          }}
        />
      ))}
    </div>
  )
}

export default function PhoneMock({ lang }: { lang: Lang }) {
  const t = T[lang]
  const [step, setStep] = useState(0) // 0 rec, 1 processing, 2 done
  const [secs, setSecs] = useState(768)

  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % 3), 3600)
    return () => clearInterval(id)
  }, [])
  useEffect(() => {
    const id = setInterval(() => setSecs((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  const mm = String(Math.floor(secs / 60)).padStart(2, '0')
  const ss = String(secs % 60).padStart(2, '0')

  return (
    <div className="relative mx-auto w-[270px] sm:w-[300px]">
      {/* glow */}
      <div aria-hidden className="absolute -inset-10 rounded-full bg-primary/25 blur-3xl animate-blob" />

      <div className="relative rounded-[46px] bg-ink p-[9px] shadow-2xl shadow-primary/30">
        <div className="relative h-[540px] sm:h-[590px] overflow-hidden rounded-[38px] bg-background">
          {/* notch */}
          <div className="absolute left-1/2 top-2.5 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-ink" />

          <div className="px-5 pt-14">
            <div className="flex items-center justify-between">
              <div className="font-genty text-lg font-semibold text-ink">{t.title}</div>
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary-dark">
                {t.example}
              </span>
            </div>
          </div>

          <div className="relative mt-4 px-5">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="rec"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="rounded-card bg-white p-4 shadow-card">
                    <div className="flex items-center gap-2 text-xs font-medium text-red-500">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ring rounded-full bg-red-400" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                      </span>
                      {t.rec}
                    </div>
                    <div className="mt-2 font-genty text-4xl font-medium tabular-nums text-ink">
                      {mm}:{ss}
                    </div>
                    <Wave />
                  </div>
                  <div className="mt-10 flex justify-center">
                    <div className="relative">
                      <span aria-hidden className="absolute inset-0 rounded-fab bg-primary/40 animate-ring" />
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-fab bg-primary shadow-lg shadow-primary/40">
                        <Square size={26} className="fill-white text-white" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 1 && (
                <motion.div
                  key="proc"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-card bg-white p-5 shadow-card"
                >
                  <div className="space-y-4">
                    {[t.proc1, t.proc2].map((label, i) => (
                      <div key={label}>
                        <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-ink/70">
                          {label}
                          {i === 0 && <Check size={14} className="text-green-600" />}
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-primary/10">
                          <motion.div
                            className="h-full rounded-full bg-primary"
                            initial={{ width: i === 0 ? '60%' : '0%' }}
                            animate={{ width: '100%' }}
                            transition={{ duration: i === 0 ? 0.9 : 2.2, delay: i === 0 ? 0 : 0.6, ease: 'easeInOut' }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 space-y-2">
                    {[88, 100, 72, 94].map((w, i) => (
                      <motion.div
                        key={i}
                        className="h-2 rounded-full bg-ink/10"
                        initial={{ width: 0 }}
                        animate={{ width: `${w}%` }}
                        transition={{ delay: 0.3 + i * 0.25, duration: 0.7 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="rounded-card bg-white p-4 shadow-card"
                >
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1 text-[11px] font-semibold text-green-700">
                    <Check size={12} /> {t.done}
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-primary-dark">{t.decisions}</div>
                  <ul className="mt-1.5 space-y-1.5 text-[13px] text-ink">
                    {[t.d1, t.d2].map((d, i) => (
                      <motion.li key={d} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.15 }} className="flex gap-2">
                        <Check size={14} className="mt-0.5 shrink-0 text-primary" /> {d}
                      </motion.li>
                    ))}
                  </ul>
                  <div className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-primary-dark">{t.actions}</div>
                  <ul className="mt-1.5 space-y-1.5 text-[13px] text-ink">
                    {[t.a1, t.a2].map((a, i) => (
                      <motion.li key={a} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.15 }} className="flex items-center gap-2">
                        <span className="h-3.5 w-3.5 shrink-0 rounded border-2 border-primary/60" /> {a}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* floating chips */}
      <div className="absolute -left-8 top-[58%] hidden animate-float items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-xs font-semibold shadow-card sm:flex">
        <Watch size={16} className="text-primary" /> {t.chipWatch}
      </div>
      <div className="absolute -right-3 bottom-28 hidden animate-floatSlow items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-xs font-semibold shadow-card sm:flex">
        <FileText size={16} className="text-primary" /> {t.chipPdf}
      </div>
    </div>
  )
}
