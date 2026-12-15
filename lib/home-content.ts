import { DATA_IN_SWEDEN_EU_VERIFIED } from '@/lib/claims'

export type Lang = 'sv' | 'en'

const sv = {
  nav: { features: 'Funktioner', pricing: 'Priser', enterprise: 'Enterprise', blog: 'Blogg', contact: 'Kontakt', cta: 'Prova gratis' },
  hero: {
    eyebrow: 'Say it.',
    h1a: 'Mötet är slut.',
    h1b: 'Protokollet är klart.',
    sub: 'Tilk spelar in, skriver ut och sammanfattar dina möten på svenska. Du får en färdig PDF med er egen logga att skicka direkt.',
    cta: 'Prova gratis',
    cta2: 'Se hur det funkar',
    micro: ['Gratis att prova', 'Ingen registrering', 'iPhone, Apple Watch och Mac'],
    badgeAlt: 'Ladda ned på App Store',
  },
  proof: ['Svenska från start', 'Ett tryck för att börja spela in', 'Egen PDF med er logga', 'Fungerar på iPhone, Apple Watch och Mac', 'Gjord för företag och föreningar'],
  stats: [
    { n: 60, unit: 'min', label: 'gratis första månaden' },
    { n: 6, unit: '', label: 'mallar för olika mötestyper' },
    { n: 1, unit: 'tryck', label: 'för att börja spela in' },
  ],
  useCases: {
    eyebrow: 'För alla som sitter i möten',
    title: 'Ett möte. Rätt dokument.',
    sub: 'Välj mall efter mötestyp. Tilk strukturerar sammanfattningen så som ni vill ha den.',
    tabs: [
      { id: 'board', tab: 'Styrelse och förening', template: 'Mötesprotokoll med agenda', text: 'Dagordning, beslut och justering i den ordning ni är vana vid. Fota agendan med kameran så följer sammanfattningen den.', points: ['Beslut för sig', 'Åtgärder med ansvarig och datum', 'Plats för ordförande och justerare'] },
      { id: 'sales', tab: 'Kundmöte och sälj', template: 'Kundmöte och säljsamtal', text: 'Se vad kunden behöver och vad ni lovade. Skicka en snygg sammanfattning medan mötet fortfarande är i färskt minne.', points: ['Behov och önskemål', 'Åtaganden åt båda håll', 'Nästa steg'] },
      { id: 'hr', tab: 'Rekrytering', template: 'Intervju och rekrytering', text: 'Var med i samtalet i stället för att skriva. Efteråt har du intrycken samlade på ett ställe.', points: ['Svar per fråga', 'Styrkor och frågetecken', 'Underlag för beslut'] },
      { id: 'edu', tab: 'Utbildning', template: 'Föreläsning och utbildning', text: 'Fånga innehållet och lyssna på riktigt. Få en ordnad sammanfattning att dela med dem som inte kunde komma.', points: ['Huvudpunkter', 'Exempel och begrepp', 'Att följa upp'] },
    ],
  },
  steps: {
    eyebrow: 'Så funkar det',
    title: 'Tre steg från möte till färdigt dokument',
    items: [
      { t: 'Tryck på inspelning', d: 'På iPhone eller direkt från handleden med Apple Watch. Lägg telefonen på bordet och var med i mötet.' },
      { t: 'Tilk skriver och sammanfattar', d: 'Du får utskriften och en strukturerad sammanfattning med beslut och åtgärder. Läs igenom och justera.' },
      { t: 'Dela som PDF', d: 'Dokumentet bär er logga och era färger. Det ser ut som att någon lade en timme på det.' },
    ],
  },
  bento: {
    eyebrow: 'Funktioner',
    title: 'Byggd för att vara enkel',
    sub: 'Färre tryck, färre steg, mer tid till det du ska göra.',
    items: [
      { k: 'dictate', t: 'Diktera', d: 'Prata, så skriver Tilk. Texten hamnar i urklippet och du klistrar in var du vill. Starta från Action Button.' },
      { k: 'watch', t: 'Apple Watch', d: 'Starta och stoppa inspelningen från handleden. Inspelningen skickas till iPhone.' },
      { k: 'pdf', t: 'PDF med er logga', d: 'Egen logga, färger och typsnitt. Gör mallen en gång, använd den på varje möte.' },
      { k: 'templates', t: 'Sex mallar', d: 'Från automatisk sammanfattning till mötesprotokoll, intervju och föreläsning.' },
      { k: 'notes', t: 'Anteckna under mötet', d: 'Markera viktiga ögonblick, notera vilka som är närvarande och skriv egna rader. Allt följer med in i sammanfattningen.' },
      { k: 'agenda', t: 'Fota agendan eller importera ljud', d: 'Håll upp kameran mot dagordningen, eller ladda in en inspelning du redan har.' },
      { k: 'mac', t: 'Tilk för Mac', d: 'Diktera i vilket program som helst. Håll ned en tangent, tala och släpp, så hamnar texten där markören står.', href: '/download' },
      { k: 'computer', t: 'Möten på din dator', d: 'Koppla datorn till telefonen med en QR-kod. Mötena skickas krypterade och ligger sedan på din egen dator.', href: '/download' },
      { k: 'mcp', t: 'Låt Claude läsa dina möten', d: 'Med ett tillägg för Claude Desktop kan du ställa frågor om dina möten. Tillägget kan bara läsa.', href: '/mcp' },
    ],
  },
  pdf: {
    eyebrow: 'Från anteckning till färdigt dokument',
    title: 'En PDF som ser ut som ert företag',
    sub: 'Välj en färg och se hur dokumentet ändras. I Pro lägger du in er egen logga, era färger och ert typsnitt en gång. Därefter ser varje mötesdokument likadant ut.',
    colors: 'Välj färg',
    docTitle: 'Styrelsemöte',
    docMeta: '12 december · 48 min',
    decisions: 'Beslut',
    actions: 'Åtgärder',
    d: ['Årsavgiften fastställs till nuvarande nivå', 'Fönsterbytet godkänns'],
    a: [['Boka offert', 'Kassör', '19 dec'], ['Skicka kallelse', 'Ordförande', '8 jan']],
    company: 'Er logga',
    example: 'Exempel',
    cta: 'Prova med ditt första möte',
  },
  data: DATA_IN_SWEDEN_EU_VERIFIED
    ? {
        eyebrow: 'Data',
        title: 'Lagras och behandlas i Sverige och EU',
        sub: 'Tilk är byggd för svenska företag och föreningar, och er data ska stanna där ni förväntar er.',
        items: [
          { t: 'Tal till text och sammanfattning i Sverige', d: 'Utförs hos en svensk leverantör.' },
          { t: 'Vår databas ligger i EU', d: 'Där finns ditt konto, din plan och din användning.' },
          { t: 'Dina möten stannar på din enhet', d: 'Inspelningar och anteckningar du gör själv sparas bara hos dig. Vi har ingen kopia, så vi kan inte läsa dem i efterhand.' },
        ],
        link: 'Läs integritetspolicyn',
      }
    : {
        eyebrow: 'Data',
        title: 'Dina möten stannar hos dig',
        sub: 'Tilk är byggd för svenska företag och föreningar. Så här hanterar vi det som är viktigast.',
        items: [
          { t: 'Dina möten stannar på din enhet', d: 'Inspelningar och anteckningar du gör själv sparas bara hos dig. Vi har ingen kopia, så vi kan inte läsa dem i efterhand.' },
          { t: 'Vår databas ligger i EU', d: 'Där finns ditt konto, din plan och din användning.' },
          { t: 'Svensk leverantör för tal till text', d: 'Ljud omvandlas till text hos en svensk leverantör.' },
        ],
        link: 'Läs integritetspolicyn',
      },
  pricing: {
    eyebrow: 'Priser',
    title: 'Börja gratis. Väx när det passar dig.',
    sub: 'Alla priser i kronor. Du köper och avslutar via Apple.',
    per: '/mån',
    popular: 'Mest valt',
    plans: [
      { name: 'Free', price: '0 kr', note: '60 minuter första månaden, därefter 30 min/mån', features: ['Spela in och få sammanfattning', 'Diktera', 'Prova PDF med egen design på första mötet'], cta: 'Ladda ned gratis', href: 'app' },
      { name: 'Pro', price: '149 kr', per: true, note: '1 000 minuter i månaden', features: ['Alla sex mallar', 'PDF med er logga, färger och typsnitt', 'Mappar med AI-insikter', 'Apple Watch', 'Diktera'], cta: 'Kom igång', href: 'app', popular: true },
      { name: 'Enterprise', price: 'Från 499 kr', per: true, note: 'För organisationer', features: ['Obegränsad inspelningstid', 'Egna mallar', 'Digitala möten (Teams, Meet, Zoom)', 'Organisation och fakturering', 'Dedikerad support'], cta: 'Kontakta oss', href: 'enterprise' },
    ],
    basic: 'Behöver du bara lite? Basic kostar 49 kr/mån och ger 300 minuter med mallen Automatisk sammanfattning.',
    more: 'Se alla detaljer',
  },
  faq: {
    title: 'Vanliga frågor',
    items: [
      { q: 'Behöver jag skapa ett konto?', a: 'Nej, du laddar ned appen och börjar spela in. Ingen e-post eller registrering krävs för att prova.' },
      { q: 'Var sparas mina möten?', a: 'Dina inspelningar och anteckningar sparas på din egen enhet. På våra servrar ligger konto, abonnemang och användning. Undantaget är digitala möten som en mötesbot spelat in åt dig (Enterprise). Läs mer i integritetspolicyn.' },
      { q: 'Fungerar Tilk på svenska?', a: 'Ja. Tilk är byggt för svenska möten med svenskt gränssnitt, svenska mallar och priser i kronor. Hur bra utskriften blir beror på ljudet, så testa med ett möte ni redan har anteckningar från.' },
      { q: 'Finns det för Android och Windows?', a: 'Inte i dag. Tilk finns för iPhone, Apple Watch och Mac. Windows är på väg, Android har vi inte planerat än.' },
      { q: 'Kan jag använda Tilk med Claude?', a: 'Ja, på Mac. Tillägget för Claude Desktop låter Claude söka i och läsa dina möten, men kan inte ändra eller radera något. Funktionen är avstängd tills du installerar den själv.', link: { href: '/mcp', label: 'Läs mer om Claude och Tilk' } },
      { q: 'Kan jag lita på sammanfattningen?', a: 'AI kan missa eller missförstå. Läs alltid igenom sammanfattningen innan du skickar ut den, och kontrollera namn, siffror och beslut.' },
      { q: 'Måste jag säga att mötet spelas in?', a: 'Ja, berätta för deltagarna. I Sverige får du som deltar spela in samtal du själv är med i, men för arbetsmöten gäller även dataskyddsreglerna. Vi går igenom det i bloggen.', link: { href: '/blog/ar-det-lagligt-att-spela-in-moten-i-sverige', label: 'Är det lagligt att spela in möten i Sverige?' } },
      { q: 'Vad kostar det?', a: 'Free är gratis. Pro kostar 149 kr i månaden. Enterprise börjar på 499 kr i månaden. Se prissidan för detaljer.' },
    ],
  },
  final: {
    title: 'Nästa möte kan skriva sig självt.',
    sub: 'Ladda ned Tilk idag och prova gratis eller boka en demo, så visar vi dig hur appen funkar.',
    cta: 'Prova gratis',
    cta2: 'Se priser',
    demo: 'Boka en demo',
    demoSubject: 'Boka en demo av Tilk',
    demoBody: 'Hej Gabriel,\n\nJag vill gärna boka en demo av Tilk.\n\nNamn:\nFöretag eller förening:\nAntal personer:\nPassande tider:\n\nVänliga hälsningar',
  },
}

type Content = typeof sv

const en: Content = {
  nav: { features: 'Features', pricing: 'Pricing', enterprise: 'Enterprise', blog: 'Blog', contact: 'Contact', cta: 'Try for free' },
  hero: {
    eyebrow: 'Say it.',
    h1a: 'The meeting is over.',
    h1b: 'The minutes are done.',
    sub: 'Tilk records, transcribes and summarises your meetings in Swedish. You get a finished PDF with your own logo, ready to send.',
    cta: 'Try for free',
    cta2: 'See how it works',
    micro: ['Free to try', 'No sign-up', 'iPhone, Apple Watch and Mac'],
    badgeAlt: 'Download on the App Store',
  },
  proof: ['Swedish from the start', 'One tap to start recording', 'Your own logo on the PDF', 'Works on iPhone, Apple Watch and Mac', 'Made for companies and associations'],
  stats: [
    { n: 60, unit: 'min', label: 'free the first month' },
    { n: 6, unit: '', label: 'templates for different meetings' },
    { n: 1, unit: 'tap', label: 'to start recording' },
  ],
  useCases: {
    eyebrow: 'For everyone who sits in meetings',
    title: 'One meeting. The right document.',
    sub: 'Pick a template by meeting type. Tilk structures the summary the way you want it.',
    tabs: [
      { id: 'board', tab: 'Boards and associations', template: 'Minutes with agenda', text: 'Agenda, decisions and approval in the order you are used to. Photograph the agenda with the camera and the summary follows it.', points: ['Decisions on their own', 'Actions with owner and date', 'Space for chair and adjuster'] },
      { id: 'sales', tab: 'Customer meetings', template: 'Customer meeting and sales call', text: 'See what the customer needs and what you promised. Send a tidy summary while the meeting is still fresh.', points: ['Needs and wishes', 'Commitments both ways', 'Next steps'] },
      { id: 'hr', tab: 'Recruiting', template: 'Interview and recruitment', text: 'Be in the conversation instead of writing. Afterwards you have your impressions gathered in one place.', points: ['Answers per question', 'Strengths and open questions', 'Basis for a decision'] },
      { id: 'edu', tab: 'Training', template: 'Lecture and training', text: 'Capture the content and actually listen. Get an organised summary to share with those who could not attend.', points: ['Main points', 'Examples and concepts', 'Follow-ups'] },
    ],
  },
  steps: {
    eyebrow: 'How it works',
    title: 'Three steps from meeting to finished document',
    items: [
      { t: 'Tap record', d: 'On iPhone, or straight from your wrist with Apple Watch. Put the phone on the table and take part in the meeting.' },
      { t: 'Tilk transcribes and summarises', d: 'You get the transcript and a structured summary with decisions and actions. Read through and adjust.' },
      { t: 'Share as PDF', d: 'The document carries your logo and colours. It looks like someone spent an hour on it.' },
    ],
  },
  bento: {
    eyebrow: 'Features',
    title: 'Built to be simple',
    sub: 'Fewer taps, fewer steps, more time for what you are there to do.',
    items: [
      { k: 'dictate', t: 'Dictate', d: 'Speak and Tilk writes. The text goes to your clipboard and you paste it anywhere. Start from the Action Button.' },
      { k: 'watch', t: 'Apple Watch', d: 'Start and stop recording from your wrist. The recording is sent to your iPhone.' },
      { k: 'pdf', t: 'PDF with your logo', d: 'Your own logo, colours and fonts. Set up the template once and use it for every meeting.' },
      { k: 'templates', t: 'Six templates', d: 'From automatic summary to minutes, interviews and lectures.' },
      { k: 'notes', t: 'Take notes during the meeting', d: 'Mark important moments, note who is present and add your own lines. Everything goes into the summary.' },
      { k: 'agenda', t: 'Photograph the agenda or import audio', d: 'Hold the camera up to the agenda, or load a recording you already have.' },
      { k: 'mac', t: 'Tilk for Mac', d: 'Dictate in any app. Hold a key, speak and let go, and the text lands where your cursor is.', href: '/en/download' },
      { k: 'computer', t: 'Meetings on your computer', d: 'Pair your computer with your phone using a QR code. Meetings are sent encrypted and then live on your own computer.', href: '/en/download' },
      { k: 'mcp', t: 'Let Claude read your meetings', d: 'With an extension for Claude Desktop you can ask questions about your meetings. The extension can only read.', href: '/en/mcp' },
    ],
  },
  pdf: {
    eyebrow: 'From notes to finished document',
    title: 'A PDF that looks like your company',
    sub: 'Pick a colour and watch the document change. In Pro you add your own logo, colours and font once. After that, every meeting document looks the same.',
    colors: 'Pick a colour',
    docTitle: 'Board meeting',
    docMeta: '12 December · 48 min',
    decisions: 'Decisions',
    actions: 'Actions',
    d: ['The annual fee stays at the current level', 'The window renovation is approved'],
    a: [['Book a quote', 'Treasurer', '19 Dec'], ['Send the notice', 'Chair', '8 Jan']],
    company: 'Your logo',
    example: 'Example',
    cta: 'Try it on your first meeting',
  },
  data: DATA_IN_SWEDEN_EU_VERIFIED
    ? {
        eyebrow: 'Data',
        title: 'Stored and processed in Sweden and the EU',
        sub: 'Tilk is built for Swedish companies and associations, and your data should stay where you expect it.',
        items: [
          { t: 'Speech-to-text and summaries in Sweden', d: 'Done by a Swedish provider.' },
          { t: 'Our database is in the EU', d: 'It holds your account, your plan and your usage.' },
          { t: 'Your meetings stay on your device', d: 'Recordings and notes you make yourself are saved only with you. We keep no copy, so we cannot read them afterwards.' },
        ],
        link: 'Read the privacy policy',
      }
    : {
        eyebrow: 'Data',
        title: 'Your meetings stay with you',
        sub: 'Tilk is built for Swedish companies and associations. Here is how we handle what matters most.',
        items: [
          { t: 'Your meetings stay on your device', d: 'Recordings and notes you make yourself are saved only with you. We keep no copy, so we cannot read them afterwards.' },
          { t: 'Our database is in the EU', d: 'It holds your account, your plan and your usage.' },
          { t: 'Swedish provider for speech-to-text', d: 'Audio is turned into text by a Swedish provider.' },
        ],
        link: 'Read the privacy policy',
      },
  pricing: {
    eyebrow: 'Pricing',
    title: 'Start free. Grow when it suits you.',
    sub: 'All prices in Swedish kronor. You buy and cancel through Apple.',
    per: '/mo',
    popular: 'Most popular',
    plans: [
      { name: 'Free', price: '0 SEK', note: '60 minutes the first month, then 30 min/month', features: ['Record and get a summary', 'Dictate', 'Try a custom PDF design on your first meeting'], cta: 'Download free', href: 'app' },
      { name: 'Pro', price: '149 SEK', per: true, note: '1,000 minutes per month', features: ['All six templates', 'PDF with your logo, colours and font', 'Folders with AI insights', 'Apple Watch', 'Dictate'], cta: 'Get started', href: 'app', popular: true },
      { name: 'Enterprise', price: 'From 499 SEK', per: true, note: 'For organisations', features: ['Unlimited recording time', 'Custom templates', 'Digital meetings (Teams, Meet, Zoom)', 'Organisation and invoicing', 'Dedicated support'], cta: 'Contact us', href: 'enterprise' },
    ],
    basic: 'Only need a little? Basic is 49 SEK/month and gives 300 minutes with the Automatic summary template.',
    more: 'See all details',
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { q: 'Do I need to create an account?', a: 'No, download the app and start recording. No email or sign-up is needed to try it.' },
      { q: 'Where are my meetings stored?', a: 'Your recordings and notes are saved on your own device. Our servers hold account, subscription and usage. The exception is digital meetings recorded for you by a meeting bot (Enterprise). Read more in the privacy policy.' },
      { q: 'Does Tilk work in Swedish?', a: 'Yes. Tilk is built for Swedish meetings with a Swedish interface, Swedish templates and prices in kronor. How good the transcript is depends on the audio, so test with a meeting you already have notes from.' },
      { q: 'Is there an Android or Windows app?', a: 'Not today. Tilk is available for iPhone, Apple Watch and Mac. Windows is on its way, and Android is not planned yet.' },
      { q: 'Can I use Tilk with Claude?', a: 'Yes, on Mac. The extension for Claude Desktop lets Claude search and read your meetings, but it cannot change or delete anything. It stays off until you install it yourself.', link: { href: '/en/mcp', label: 'Read more about Claude and Tilk' } },
      { q: 'Can I trust the summary?', a: 'AI can miss or misunderstand things. Always read the summary before sending it out and check names, numbers and decisions.' },
      { q: 'Do I have to tell people the meeting is recorded?', a: 'Yes, tell the participants. Swedish law lets you record conversations you take part in, but data protection rules also apply to work meetings. We cover it on the blog (in Swedish).', link: { href: '/blog/ar-det-lagligt-att-spela-in-moten-i-sverige', label: 'Är det lagligt att spela in möten i Sverige?' } },
      { q: 'What does it cost?', a: 'Free is free. Pro costs 149 SEK per month. Enterprise starts at 499 SEK per month. See the pricing page for details.' },
    ],
  },
  final: {
    title: 'Your next meeting can write itself.',
    sub: 'Download Tilk today and try it free, or book a demo and we will show you how the app works.',
    cta: 'Try for free',
    cta2: 'See pricing',
    demo: 'Book a demo',
    demoSubject: 'Book a Tilk demo',
    demoBody: 'Hi Gabriel,\n\nI would like to book a demo of Tilk.\n\nName:\nCompany or organisation:\nNumber of people:\nSuitable times:\n\nBest regards',
  },
}

export const content: Record<Lang, Content> = { sv, en }
