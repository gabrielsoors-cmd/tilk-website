import { Download, Lock, Search, ListChecks, FileText, MessageSquareText, ShieldCheck, Sparkles } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Reveal from '@/components/motion/Reveal'
import Spotlight from '@/components/motion/Spotlight'
import CtaButton from '@/components/motion/CtaButton'
import FinalCta from '@/components/home/FinalCta'
import type { Lang } from '@/lib/home-content'

const T = {
  sv: {
    base: '',
    h1: 'Låt Claude läsa dina möten',
    sub: 'Med Tilks tillägg för Claude Desktop kan du fråga om dina möten i vanlig text. Mötena stannar på din dator, och tillägget kan bara läsa.',
    cta: 'Ladda ned Tilk för Mac',
    ctaHref: '/download',
    note: 'Kräver Tilk för Mac, en kopplad telefon och en betald plan. Du behöver också Claude Desktop.',
    askTitle: 'Så kan det se ut',
    asks: [
      'Vad beslutade vi om budgeten på styrelsemötet i förra veckan?',
      'Lista allt jag har lovat göra efter kundmötena den här månaden.',
      'Skriv ett uppföljningsmejl utifrån gårdagens möte.',
      'Har vi pratat om fönsterbytet förut? Vad sades då?',
    ],
    whatTitle: 'Vad är det här?',
    what: [
      'MCP är ett öppet sätt för AI-assistenter att prata med program på din dator. Tilks MCP-server är en liten del av Mac-appen som svarar när Claude frågar efter dina möten.',
      'Den körs lokalt på din dator. Det finns ingen server hos oss som Claude ansluter till, och därför fungerar det inte med claude.ai i webbläsaren eller i mobilen. Bara med Claude Desktop på din Mac.',
    ],
    toolsTitle: 'Vad kan Claude göra?',
    toolsSub: 'Fem verktyg, alla skrivskyddade. Claude kan inte ändra, skapa eller radera något i Tilk.',
    tools: [
      { i: ListChecks, t: 'Lista möten', d: 'Se vilka möten som finns och när de hölls.' },
      { i: Search, t: 'Söka i möten', d: 'Hitta det som sades, i alla dina möten på en gång.' },
      { i: FileText, t: 'Läsa sammanfattning', d: 'Hämta sammanfattningen av ett visst möte.' },
      { i: MessageSquareText, t: 'Läsa utskrift', d: 'Hämta hela utskriften när detaljerna behövs.' },
      { i: ListChecks, t: 'Hämta åtgärder', d: 'Plocka ut åtgärderna med ansvarig och datum.' },
    ],
    stepsTitle: 'Så kommer du igång',
    steps: [
      { t: 'Installera Tilk för Mac', d: 'Ladda ned appen och koppla den till telefonen med en QR-kod. Då hamnar dina möten krypterade på datorn.' },
      { t: 'Lägg till tillägget', d: 'Öppna inställningarna i Tilk för Mac och välj Claude. Med ett klick installeras tillägget i Claude Desktop.' },
      { t: 'Fråga Claude', d: 'Öppna Claude Desktop och fråga om dina möten. Claude ber om lov första gången den använder tillägget.' },
    ],
    privTitle: 'Vad händer med dina uppgifter?',
    priv: [
      { t: 'Mötena ligger kvar hos dig', d: 'Tilk läser från den krypterade kopian på din dator. Vi laddar inte upp något extra för att Claude ska kunna läsa.' },
      { t: 'Det du frågar om skickas till Claude', d: 'När Claude läser ett möte skickas texten till den AI-tjänst du använder, enligt dina egna villkor med dem. Det är ditt val, och du bör tänka efter innan du låter Claude läsa möten med känslig information.' },
      { t: 'Av tills du slår på det', d: 'Tillägget finns inte i Claude Desktop förrän du installerar det själv, och du kan ta bort det när du vill. För Enterprise är datorkoppling avstängd tills organisationens administratör slår på den.' },
      { t: 'Bara läsa, med flit', d: 'Mötestext är sådant andra har sagt, och en AI kan luras av text den läser. Därför har tillägget inga verktyg som kan ändra något.' },
    ],
    faqTitle: 'Vanliga frågor',
    faq: [
      { q: 'Kostar det extra?', a: 'Nej. Tillägget ingår, men datorkopplingen kräver en betald plan (Basic, Pro eller Enterprise). Dina kostnader för Claude bestäms av ditt eget avtal med dem.' },
      { q: 'Funkar det med andra AI-program?', a: 'I dag har vi byggt och testat tillägget för Claude Desktop.' },
      { q: 'Kan Claude läsa ett möte jag inte vill dela?', a: 'Claude kan läsa de möten som finns på den kopplade datorn. Koppla bort datorn på telefonen, eller ta bort tillägget, om du vill stänga dörren.' },
      { q: 'Kan jag lita på svaret?', a: 'AI kan missa eller missförstå. Kontrollera namn, siffror och beslut mot sammanfattningen innan du agerar på dem.' },
    ],
    more: 'Läs mer i',
    privacy: 'integritetspolicyn',
    privHref: '/privacy',
    support: 'Frågor? Skriv till',
  },
  en: {
    base: '/en',
    h1: 'Let Claude read your meetings',
    sub: 'With the Tilk extension for Claude Desktop you can ask about your meetings in plain language. The meetings stay on your computer, and the extension can only read.',
    cta: 'Download Tilk for Mac',
    ctaHref: '/en/download',
    note: 'Requires Tilk for Mac, a paired phone and a paid plan. You also need Claude Desktop.',
    askTitle: 'What it can look like',
    asks: [
      'What did we decide about the budget at last week’s board meeting?',
      'List everything I promised to do after this month’s customer meetings.',
      'Write a follow-up email based on yesterday’s meeting.',
      'Have we talked about the window renovation before? What was said?',
    ],
    whatTitle: 'What is this?',
    what: [
      'MCP is an open way for AI assistants to talk to programs on your computer. Tilk’s MCP server is a small part of the Mac app that answers when Claude asks for your meetings.',
      'It runs locally on your computer. There is no server at our end that Claude connects to, so it does not work with claude.ai in the browser or on mobile. Only with Claude Desktop on your Mac.',
    ],
    toolsTitle: 'What can Claude do?',
    toolsSub: 'Five tools, all read-only. Claude cannot change, create or delete anything in Tilk.',
    tools: [
      { i: ListChecks, t: 'List meetings', d: 'See which meetings exist and when they were held.' },
      { i: Search, t: 'Search meetings', d: 'Find what was said, across all your meetings at once.' },
      { i: FileText, t: 'Read a summary', d: 'Fetch the summary of a particular meeting.' },
      { i: MessageSquareText, t: 'Read a transcript', d: 'Fetch the full transcript when the details matter.' },
      { i: ListChecks, t: 'Get action items', d: 'Pull out the actions with owner and date.' },
    ],
    stepsTitle: 'Getting started',
    steps: [
      { t: 'Install Tilk for Mac', d: 'Download the app and pair it with your phone using a QR code. Your meetings then land encrypted on your computer.' },
      { t: 'Add the extension', d: 'Open the settings in Tilk for Mac and choose Claude. One click installs the extension in Claude Desktop.' },
      { t: 'Ask Claude', d: 'Open Claude Desktop and ask about your meetings. Claude asks for permission the first time it uses the extension.' },
    ],
    privTitle: 'What happens to your data?',
    priv: [
      { t: 'Your meetings stay with you', d: 'Tilk reads from the encrypted copy on your computer. We upload nothing extra so that Claude can read.' },
      { t: 'What you ask about is sent to Claude', d: 'When Claude reads a meeting, the text is sent to the AI service you use, under your own terms with them. It is your choice, and you should think twice before letting Claude read meetings with sensitive information.' },
      { t: 'Off until you turn it on', d: 'The extension is not in Claude Desktop until you install it yourself, and you can remove it whenever you like. For Enterprise, computer pairing is off until the organisation’s administrator turns it on.' },
      { t: 'Read-only, on purpose', d: 'Meeting text is what other people said, and an AI can be misled by text it reads. That is why the extension has no tools that can change anything.' },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'Does it cost extra?', a: 'No. The extension is included, but pairing a computer requires a paid plan (Basic, Pro or Enterprise). Your costs for Claude are set by your own agreement with them.' },
      { q: 'Does it work with other AI programs?', a: 'Today we have built and tested the extension for Claude Desktop.' },
      { q: 'Can Claude read a meeting I do not want to share?', a: 'Claude can read the meetings that exist on the paired computer. Unpair the computer on your phone, or remove the extension, to close the door.' },
      { q: 'Can I trust the answer?', a: 'AI can miss or misunderstand things. Check names, numbers and decisions against the summary before you act on them.' },
    ],
    more: 'Read more in the',
    privacy: 'privacy policy',
    privHref: '/en/privacy',
    support: 'Questions? Write to',
  },
}

export default function McpPage({ lang }: { lang: Lang }) {
  const t = T[lang]
  return (
    <>
      <Navbar />
      <main>
        <section className="relative overflow-hidden px-5 pb-14 pt-28 text-center sm:px-6 sm:pb-20 sm:pt-36">
          <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
          <div className="relative mx-auto max-w-3xl">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
              <Sparkles size={26} aria-hidden />
            </span>
            <h1 className="mt-6 font-genty text-4xl font-medium text-ink text-balance sm:text-6xl">{t.h1}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/70 sm:text-xl">{t.sub}</p>
            <div className="mt-9 flex justify-center">
              <CtaButton href={t.ctaHref} external={false}>
                <Download size={20} aria-hidden className="hidden sm:block" />
                {t.cta}
              </CtaButton>
            </div>
            <p className="mx-auto mt-5 flex max-w-xl items-start justify-center gap-2 text-sm text-ink/65">
              <ShieldCheck size={18} aria-hidden className="mt-0.5 shrink-0 text-primary-dark" />
              <span>{t.note}</span>
            </p>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 sm:pb-24">
          <h2 className="mx-auto mb-8 max-w-4xl text-center font-genty text-3xl font-medium text-ink">{t.askTitle}</h2>
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-2">
            {t.asks.map((a, i) => (
              <Reveal key={a} delay={i * 0.08}>
                <p className="h-full rounded-[20px] border border-ink/10 bg-white p-5 text-ink/80 shadow-card">“{a}”</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-genty text-3xl font-medium text-ink">{t.whatTitle}</h2>
            {t.what.map((p) => (<p key={p} className="mt-4 text-lg text-ink/75">{p}</p>))}
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="font-genty text-3xl font-medium text-ink">{t.toolsTitle}</h2>
            <p className="mx-auto mt-3 max-w-2xl text-ink/70">{t.toolsSub}</p>
          </div>
          <div className="mx-auto mt-8 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {t.tools.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.06}>
                <Spotlight className="h-full rounded-[24px] border border-ink/10 bg-white p-6 shadow-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30">
                    <x.i size={22} aria-hidden />
                  </span>
                  <h3 className="mt-4 font-genty text-xl font-medium text-ink">{x.t}</h3>
                  <p className="mt-2 text-ink/70">{x.d}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 sm:pb-24">
          <h2 className="mx-auto mb-8 max-w-4xl text-center font-genty text-3xl font-medium text-ink">{t.stepsTitle}</h2>
          <ol className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-3">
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

        <section className="px-5 pb-20 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-4xl rounded-[28px] bg-primary-soft p-7 sm:p-10">
            <h2 className="flex items-center gap-3 font-genty text-3xl font-medium text-ink">
              <Lock size={26} aria-hidden className="text-primary-dark" /> {t.privTitle}
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {t.priv.map((p) => (
                <div key={p.t}>
                  <h3 className="font-semibold text-ink">{p.t}</h3>
                  <p className="mt-1 text-ink/75">{p.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-ink/75">
              {t.more} <Link href={t.privHref} className="font-semibold text-primary-dark underline underline-offset-4">{t.privacy}</Link>.
            </p>
          </div>
        </section>

        <section className="px-5 pb-20 sm:px-6 sm:pb-24">
          <h2 className="mx-auto mb-8 max-w-4xl text-center font-genty text-3xl font-medium text-ink">{t.faqTitle}</h2>
          <div className="mx-auto max-w-3xl space-y-5">
            {t.faq.map((f) => (
              <div key={f.q} className="rounded-[20px] border border-ink/10 bg-white p-5 shadow-card">
                <h3 className="font-semibold text-ink">{f.q}</h3>
                <p className="mt-1 text-ink/70">{f.a}</p>
              </div>
            ))}
            <p className="pt-2 text-center text-ink/70">
              {t.support} <a href="mailto:contact@tilk.app" className="font-semibold text-primary-dark underline-offset-4 hover:underline">contact@tilk.app</a>
            </p>
          </div>
        </section>

        <FinalCta lang={lang} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
