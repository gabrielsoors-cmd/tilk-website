import Image from 'next/image'
import { FileText, Users, Video, ReceiptText, Headphones, Sparkles } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Reveal from '@/components/motion/Reveal'
import Spotlight from '@/components/motion/Spotlight'
import CtaButton from '@/components/motion/CtaButton'
import FinalCta from '@/components/home/FinalCta'
import { PRICES } from '@/lib/plans'
import type { Lang } from '@/lib/home-content'

const T = {
  sv: {
    badge: 'För organisationer',
    h1: 'Tilk för hela organisationen',
    sub: 'Alla funktioner i Pro, plus egna mallar, digitala möten och en fakturering som passar er. Vi sätter upp det tillsammans med er.',
    cta1: 'Boka demo',
    cta2: 'Få offert',
    imgAlt: 'Två kollegor i ett möte som dokumenteras av Tilk',
    h2: 'Allt i Pro, plus',
    items: [
      { i: Sparkles, t: 'Egna mallar', d: 'Mallar för era mötestyper: beslutsmöte, säljsamtal, projektmöte eller något helt eget.' },
      { i: Video, t: 'Digitala möten', d: 'Låt Tilk delta i Teams, Google Meet och Zoom. Alla deltagare ska informeras om att mötet spelas in.' },
      { i: Users, t: 'Organisation och roller', d: 'Samla kollegorna under en organisationskod. Den som anger koden först blir administratör.' },
      { i: FileText, t: 'Er PDF-profil', d: 'Logga, färger och typsnitt så att varje mötesdokument ser ut som ert företag.' },
      { i: ReceiptText, t: 'Fakturering', d: 'Vi fakturerar er direkt, så slipper ni hantera köp i appen för varje person.' },
      { i: Headphones, t: 'Dedikerad support', d: 'Ni når oss direkt och vi hjälper er igång.' },
    ],
    priceTitle: `Från ${PRICES.enterpriseFrom} i månaden`,
    priceText: 'Priset beror på antal användare, minuter och vilka mallar ni vill ha. Kontakta oss för en offert som passar er organisation.',
    priceCta: 'Kontakta oss',
    note: 'Frågor om hur vi hanterar uppgifter? Be om svaren skriftligt så får ni dem inför ett avtal.',
  },
  en: {
    badge: 'For organisations',
    h1: 'Tilk for the whole organisation',
    sub: 'Everything in Pro, plus custom templates, digital meetings and invoicing that suits you. We set it up together with you.',
    cta1: 'Book a demo',
    cta2: 'Get a quote',
    imgAlt: 'Two colleagues in a meeting documented by Tilk',
    h2: 'Everything in Pro, plus',
    items: [
      { i: Sparkles, t: 'Custom templates', d: 'Templates for your meeting types: decision meeting, sales call, project meeting or something entirely your own.' },
      { i: Video, t: 'Digital meetings', d: 'Let Tilk join Teams, Google Meet and Zoom. All participants should be told the meeting is recorded.' },
      { i: Users, t: 'Organisation and roles', d: 'Gather colleagues under one organisation code. The first person to enter the code becomes administrator.' },
      { i: FileText, t: 'Your PDF profile', d: 'Logo, colours and font so every meeting document looks like your company.' },
      { i: ReceiptText, t: 'Invoicing', d: 'We invoice you directly, so nobody has to handle in-app purchases.' },
      { i: Headphones, t: 'Dedicated support', d: 'You reach us directly and we help you get started.' },
    ],
    priceTitle: `From ${PRICES.enterpriseFrom.replace(' kr', ' SEK')} per month`,
    priceText: 'The price depends on the number of users, minutes and templates. Contact us for a quote that fits your organisation.',
    priceCta: 'Contact us',
    note: 'Questions about how we handle data? Ask for the answers in writing so you have them before signing an agreement.',
  },
}

export default function EnterprisePage({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-enterprise/15 blur-3xl animate-blob" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
            <div className="text-center lg:text-left">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary-dark">{t.badge}</span>
              <h1 className="mt-5 font-genty text-4xl font-medium text-ink text-balance sm:text-6xl">{t.h1}</h1>
              <p className="mx-auto mt-5 max-w-xl text-lg text-ink/70 sm:text-xl lg:mx-0">{t.sub}</p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
                <CtaButton href="mailto:enterprise@tilk.app" external={false}>{t.cta1}</CtaButton>
                <CtaButton href="mailto:enterprise@tilk.app" external={false} variant="ghost">{t.cta2}</CtaButton>
              </div>
            </div>
            <div className="mx-auto max-w-[300px] sm:max-w-sm lg:max-w-none">
              <Image src="/images/tilk-enterprise-mote-tva-personer.webp" alt={t.imgAlt} width={1122} height={1402} priority sizes="(max-width: 1024px) 384px, 520px" className="w-full animate-floatSlow rounded-[32px] shadow-2xl shadow-primary/20" />
            </div>
          </div>
        </section>

        <section className="bg-white px-4 py-20 sm:px-6 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal><h2 className="text-center font-genty text-3xl font-medium text-ink sm:text-5xl">{t.h2}</h2></Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {t.items.map((it, i) => (
                <Reveal key={it.t} delay={(i % 3) * 0.08}>
                  <Spotlight className="h-full rounded-[24px] border border-ink/10 bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                      <it.i size={22} />
                    </span>
                    <h3 className="mt-5 font-genty text-2xl font-medium text-ink">{it.t}</h3>
                    <p className="mt-2 text-ink/70">{it.d}</p>
                  </Spotlight>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-20 text-center sm:px-6 sm:py-28">
          <Reveal className="mx-auto max-w-2xl">
            <h2 className="font-genty text-3xl font-medium text-ink sm:text-5xl">{t.priceTitle}</h2>
            <p className="mt-4 text-lg text-ink/70">{t.priceText}</p>
            <div className="mt-8 flex justify-center"><CtaButton href="mailto:enterprise@tilk.app" external={false}>{t.priceCta}</CtaButton></div>
            <p className="mt-6 text-sm text-ink/60">{t.note} <a className="font-semibold text-primary-dark underline" href="mailto:enterprise@tilk.app">enterprise@tilk.app</a></p>
          </Reveal>
        </section>

        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
