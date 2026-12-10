import { Download, Mic, MonitorSmartphone, Sparkles, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Reveal from '@/components/motion/Reveal'
import Spotlight from '@/components/motion/Spotlight'
import CtaButton from '@/components/motion/CtaButton'
import FinalCta from '@/components/home/FinalCta'
import { MAC_DOWNLOAD_URL } from '@/lib/plans'
import type { Lang } from '@/lib/home-content'

const T = {
  sv: {
    h1: 'Tilk för Mac',
    sub: 'Diktera i vilket program som helst och ha dina möten nära till hands på datorn.',
    cta: 'Ladda ned för Mac',
    req: 'För macOS 12 eller senare. Fungerar på både Apple-chip och Intel. Signerad och godkänd av Apple.',
    needs: 'Du loggar in med samma konto som i mobilappen, och dikteringen använder samma minuter.',
    winTitle: 'Windows',
    win: 'Windows-versionen är på väg. Vill du bli meddelad? Skriv till',
    featuresTitle: 'Vad du får',
    features: [
      { i: Mic, t: 'Diktera överallt', d: 'Håll ned en tangent, säg det du vill skriva och släpp. Texten hamnar där markören står, i mejl, dokument och chattar.' },
      { i: MonitorSmartphone, t: 'Dina möten på datorn', d: 'Koppla datorn till telefonen med en QR-kod. Mötena ligger krypterade på din egen dator.' },
      { i: Sparkles, t: 'Tillägg för Claude Desktop', d: 'Installera med ett klick, så kan Claude läsa dina mötesanteckningar. Tillägget kan bara läsa, inte ändra eller radera något.' },
    ],
    stepsTitle: 'Så kommer du igång',
    steps: [
      { t: 'Ladda ned och installera', d: 'Öppna filen du laddade ned och dra Tilk till mappen Program.' },
      { t: 'Starta Tilk', d: 'Godkänn villkoren och tillåt mikrofonen när macOS frågar.' },
      { t: 'Koppla till telefonen', d: 'Öppna Tilk i telefonen, välj Datorer och skanna QR-koden som visas på datorn.' },
      { t: 'Börja diktera', d: 'Håll ned den tangent du valt (standard är fn-tangenten), tala, och släpp.' },
    ],
    helpTitle: 'Om macOS frågar om tillstånd',
    help: [
      'Mikrofon: behövs för att kunna lyssna när du dikterar.',
      'Inmatningsövervakning och Hjälpmedel: behövs för att Tilk ska märka din snabbtangent och kunna sätta in texten där du skriver. Du hittar dem i Systeminställningar under Integritet och säkerhet.',
      'Nyckelring: macOS kan be om ditt Mac-lösenord. Skriv det och välj Tillåt alltid.',
    ],
    updates: 'Tilk uppdaterar sig själv. När det finns en ny version visas en knapp i appen, och du väljer när du vill installera.',
    support: 'Fastnar du? Skriv till',
  },
  en: {
    h1: 'Tilk for Mac',
    sub: 'Dictate in any app and keep your meetings close at hand on your computer.',
    cta: 'Download for Mac',
    req: 'For macOS 12 or later. Works on both Apple silicon and Intel. Signed and notarised by Apple.',
    needs: 'You sign in with the same account as in the mobile app, and dictation uses the same minutes.',
    winTitle: 'Windows',
    win: 'The Windows version is on its way. Want to be notified? Write to',
    featuresTitle: 'What you get',
    features: [
      { i: Mic, t: 'Dictate anywhere', d: 'Hold a key, say what you want to write and let go. The text lands where your cursor is, in emails, documents and chats.' },
      { i: MonitorSmartphone, t: 'Your meetings on your computer', d: 'Pair your computer with your phone using a QR code. Meetings are stored encrypted on your own computer.' },
      { i: Sparkles, t: 'Extension for Claude Desktop', d: 'Install it with one click and Claude can read your meeting notes. The extension can only read, never change or delete anything.' },
    ],
    stepsTitle: 'Getting started',
    steps: [
      { t: 'Download and install', d: 'Open the file you downloaded and drag Tilk to the Applications folder.' },
      { t: 'Start Tilk', d: 'Accept the terms and allow the microphone when macOS asks.' },
      { t: 'Pair with your phone', d: 'Open Tilk on your phone, choose Computers and scan the QR code shown on your computer.' },
      { t: 'Start dictating', d: 'Hold the key you have chosen (the fn key by default), speak, and let go.' },
    ],
    helpTitle: 'If macOS asks for permission',
    help: [
      'Microphone: needed to listen while you dictate.',
      'Input Monitoring and Accessibility: needed so Tilk can notice your shortcut key and insert the text where you are typing. You find them in System Settings under Privacy & Security.',
      'Keychain: macOS may ask for your Mac password. Enter it and choose Always Allow.',
    ],
    updates: 'Tilk updates itself. When a new version is available a button appears in the app, and you choose when to install it.',
    support: 'Stuck? Write to',
  },
}

export default function DownloadPage({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-4 pb-14 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-36">
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
          <div className="relative mx-auto max-w-3xl">
            <h1 className="font-genty text-4xl font-medium text-ink text-balance sm:text-6xl">{t.h1}</h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink/70 sm:text-xl">{t.sub}</p>
            <div className="mt-9 flex justify-center">
              <CtaButton href={MAC_DOWNLOAD_URL} external={false}>
                <Download size={20} aria-hidden />
                {t.cta}
              </CtaButton>
            </div>
            <p className="mx-auto mt-5 flex max-w-xl items-start justify-center gap-2 text-sm text-ink/65">
              <ShieldCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-primary-dark" />
              <span>{t.req}</span>
            </p>
            <p className="mx-auto mt-2 max-w-xl text-sm text-ink/65">{t.needs}</p>
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6 sm:pb-24">
          <h2 className="mx-auto mb-8 max-w-4xl text-center font-genty text-3xl font-medium text-ink">{t.featuresTitle}</h2>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
            {t.features.map((f, i) => (
              <Reveal key={f.t} delay={i * 0.1}>
                <Spotlight className="h-full rounded-[24px] border border-ink/10 bg-white p-7 shadow-card">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                    <f.i size={24} aria-hidden />
                  </span>
                  <h3 className="mt-5 font-genty text-xl font-medium text-ink">{f.t}</h3>
                  <p className="mt-2 text-ink/70">{f.d}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="px-4 pb-16 sm:px-6 sm:pb-24">
          <h2 className="mx-auto mb-8 max-w-4xl text-center font-genty text-3xl font-medium text-ink">{t.stepsTitle}</h2>
          <ol className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
            {t.steps.map((s, i) => (
              <li key={s.t} className="flex gap-4 rounded-[20px] border border-ink/10 bg-white p-5 shadow-card">
                <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-soft font-semibold text-primary-dark">{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-ink">{s.t}</h3>
                  <p className="mt-1 text-ink/70">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="px-4 pb-16 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-3xl rounded-[24px] bg-primary-soft p-7 sm:p-9">
            <h2 className="font-genty text-2xl font-medium text-ink">{t.helpTitle}</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-ink/80">
              {t.help.map((h) => (<li key={h}>{h}</li>))}
            </ul>
            <p className="mt-5 text-ink/80">{t.updates}</p>
            <p className="mt-3 text-ink/80">
              {t.support} <a href="mailto:contact@tilk.app" className="font-semibold text-primary-dark underline-offset-4 hover:underline">contact@tilk.app</a>
            </p>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-ink/70">
            <strong className="text-ink">{t.winTitle}.</strong> {t.win}{' '}
            <a href="mailto:contact@tilk.app" className="font-semibold text-primary-dark underline-offset-4 hover:underline">contact@tilk.app</a>.
          </p>
        </section>

        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
