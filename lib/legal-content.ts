/**
 * Integritetspolicy och användarvillkor (sv + en). Utkast 2026-12-07, jurist ska granska före släpp.
 *
 * SLÄPPVILLKOR (texten nedan förutsätter att alla är uppfyllda när sidorna går live; se PR-beskrivningen):
 *  1. `ai-chat` körs hos den svenska AI-leverantören och OpenAI-nyckeln är indragen.
 *  2. Leverantörsavtal och lagringstider är bekräftade (AI-leverantör, e-post, mötesbot, databas).
 *  3. Rensningen av IP-hash och inaktivitetsraderingen (90 dagar) är aktiverade.
 *  4. `dictate-device` sparar varken ljud eller text.
 *  5. Datumet nedan är satt till publiceringsdagen.
 * Regel: inga leverantörs- eller modellnamn utåt, bara kategorier (beslut 2026-12-04).
 */

export type Block =
  | { p: string }
  | { h3: string }
  | { ul: string[] }
  | { table: { head: string[]; rows: string[][] } }

export interface LegalDoc {
  title: string
  updatedLabel: string
  updated: string
  sections: { h: string; blocks: Block[] }[]
}

export const LEGAL_UPDATED_SV = '16 december 2026'
export const LEGAL_UPDATED_EN = '16 December 2026'

/* ───────────────────────── Integritetspolicy (sv) ───────────────────────── */

export const PRIVACY_SV: LegalDoc = {
  title: 'Integritetspolicy för Tilk',
  updatedLabel: 'Senast uppdaterad:',
  updated: LEGAL_UPDATED_SV,
  sections: [
    {
      h: '1. Vilka vi är',
      blocks: [
        { p: 'Soors Ventures AB, org.nr 559558-8772, Snickarvägen 12, 796 30 Älvdalen, tillhandahåller Tilk. Kontakt: contact@tilk.app.' },
        { p: 'Policyn gäller appen Tilk (iPhone, iPad och Apple Watch), Tilks datorapp och webbplatsen tilk.app.' },
        { h3: 'Vem ansvarar för vad' },
        { p: 'Vi är personuppgiftsansvariga för uppgifter om ditt konto, din plan och din användning, köpstatus från Apple, support, teknisk drift och säkerhet samt besöksstatistik på webbplatsen.' },
        { p: 'Innehållet i dina möten (ljud, utskrifter, sammanfattningar och dikterad text) bestämmer du eller din organisation över: ni avgör när något spelas in, vilka som deltar och vad resultatet används till. För det innehållet behandlar vi uppgifterna på ert uppdrag, som personuppgiftsbiträde, och bara för att leverera de funktioner du ber om. Det gäller även om du använder en gratisplan eller en privat plan i din verksamhet. Använder du Tilk enbart för privata ändamål behandlar vi innehållet bara för att utföra det du ber om.' },
        { p: 'Använder du eller din organisation Tilk i en verksamhet kan ni få vårt personuppgiftsbiträdesavtal genom att skriva till contact@tilk.app. Det gäller oavsett vilken plan ni har.' },
      ],
    },
    {
      h: '2. Kort sammanfattning',
      blocks: [
        {
          ul: [
            'Dina inspelningar, utskrifter och sammanfattningar sparas på din egen enhet. Vi har ingen kopia av dem på våra servrar, med undantag som beskrivs nedan: tillfällig behandling när du ber appen transkribera, diktera eller sammanfatta, den krypterade brevlådan om du kopplar en dator, och digitala möten som en mötesbot spelat in åt dig (Enterprise).',
            'Vi använder inte ditt innehåll för att träna AI-modeller, och vi säljer inte personuppgifter.',
            'Du kan radera ditt konto direkt i appen.',
          ],
        },
      ],
    },
    {
      h: '3. Vilka uppgifter vi behandlar och varför',
      blocks: [
        {
          table: {
            head: ['Uppgift', 'Syfte', 'Rättslig grund'],
            rows: [
              ['Ljud, utskrifter och sammanfattningar du skapar i appen', 'Leverera tjänsten: omvandla tal till text, sammanfatta, visa och exportera', 'Du eller din organisation avgör grunden (se nedan); vi behandlar som biträde'],
              ['Ljud och text vid diktering på datorn', 'Omvandla det du säger till städad text som skrivs in där markören står', 'Som ovan'],
              ['Ordlista du själv lagt in', 'Hjälpa till med stavning av namn och facktermer vid utskrift', 'Som ovan'],
              ['Konto- och planuppgifter (kontoidentifierare, vald plan, organisationstillhörighet om du har en, använda minuter, datum för senaste aktivitet)', 'Ge dig rätt plan och gränser, validera köp, förhindra missbruk', 'Avtal; berättigat intresse (art. 6.1 f)'],
              ['Om du raderar ett gratiskonto: en enkelriktad kodad version (hash) av enhetens identifierare och antal använda minuter, utan koppling till dig eller något innehåll', 'Förhindra att gratisminuterna återställs genom att radera kontot om och om igen', 'Berättigat intresse (art. 6.1 f)'],
              ['Köpinformation från Apple (prenumerationsstatus)', 'Låsa upp betalda funktioner', 'Avtal'],
              ['Teknisk information (appversion, enhetstyp, felmeddelanden, tekniska driftloggar) och en hashad IP-adress när en datorkoppling startas', 'Drift, säkerhet, felsökning och skydd mot missbruk', 'Berättigat intresse'],
              ['Användningsräknare vid diktering (antal och tid, inte innehållet)', 'Hålla gränser i din plan och skydda mot missbruk', 'Avtal; berättigat intresse'],
              ['Valfria svar i introduktionen (vad du vill använda Tilk till, vad som är viktigast och hur du hörde om Tilk). De skickas en gång som en anonym räknare, bara om du svarar: utan kontoidentifierare, enhetsidentifierare eller exakt tid', 'Förstå vilka behov och kanaler som är viktiga och förbättra Tilk', 'Berättigat intresse (art. 6.1 f)'],
              ['E-postadress och namn om du själv anger dem, eller om du ingår i en företagsorganisation som får e-post från oss (t.ex. inbjudan)', 'Support och organisationsadministration', 'Avtal; berättigat intresse'],
              ['Mikrofonåtkomst (telefon och dator)', 'Spela in och diktera', 'Behörigheten i operativsystemet är tekniskt tillstånd, inte ett samtycke enligt GDPR. Behandlingen sker för att leverera funktionen (avtal). Stänger du av behörigheten fungerar inte inspelning och diktering.'],
              ['Besöksstatistik på webbplatsen, om du tillåter den i cookie-rutan', 'Förstå hur webbplatsen används och förbättra den', 'Samtycke (art. 6.1 a)'],
            ],
          },
        },
        { p: 'Du behöver inte ange namn eller e-postadress för att använda grundfunktionerna.' },
        { h3: 'Rättslig grund för mötesinnehåll' },
        { p: 'Att du har accepterat våra villkor ger inte en rättslig grund för behandling av andra personers uppgifter i ett möte. Den grunden måste du eller din organisation ha, till exempel berättigat intresse, avtal med den som deltar eller samtycke. Vi behandlar innehållet enligt era instruktioner.' },
        { h3: 'Personer som förekommer i möten' },
        { p: 'Du som spelar in ansvarar för att deltagarna får information om inspelningen före mötet. Vi har en sida för deltagare på tilk.app/participants med en text du kan visa eller läsa upp. Du som har blivit inspelad och vill veta mer eller utöva dina rättigheter kan skriva till contact@tilk.app, även om du inte har något Tilk-konto. Vi hjälper dig att komma i kontakt med den som spelade in, eftersom det oftast är hen eller dennes organisation som ansvarar för uppgifterna.' },
        { h3: 'Känsliga uppgifter' },
        { p: 'Tilk är ett allmänt mötesverktyg och är inte avsett för vård, myndighetsutövning eller annan verksamhet som kräver särskilda skyddsåtgärder. Möten kan ändå innehålla uppgifter om till exempel hälsa, fackligt medlemskap eller lagöverträdelser. Sådana uppgifter får bara behandlas om du eller din organisation har rätt grund enligt artikel 9 eller 10 i GDPR. Vi gör ingen särskild behandling av dem, och rösten används inte för att identifiera någon.' },
      ],
    },
    {
      h: '4. Hur dina inspelningar och texter behandlas',
      blocks: [
        { h3: 'Transkribering' },
        { p: 'När du transkriberar skickas ljudet krypterat till en leverantör som behandlar det för vår räkning. Ljud transkriberas hos en svensk leverantör i Sverige. Ljudet används bara för att skapa texten och lagras inte av oss.' },
        { h3: 'Diktering på datorn' },
        { p: 'När du håller in dikteringstangenten spelas ljudet in från datorns mikrofon och skickas krypterat via vår server till leverantören för utskrift och städning (borttagning av tvekljud som "eh" och "öh", samt anpassning av siffror och skiljetecken). Ljud och text sparas inte hos oss, bara räknare för tid och antal. Texten skrivs sedan in i det program där markören står. Om utskriften misslyckas sparas ljudet krypterat på din dator så att du kan försöka igen.' },
        { p: 'Historiken över dina senaste diktat ligger krypterad på din dator och du kan radera den när som helst. Minnet som lär sig hur du pratar och skriver (ord du rättat) skapas av dina egna rättelser, ligger bara på din dator och skickas inte till oss. Den ordlista du själv lagt in skickas däremot med som stavningshjälp vid utskrift. Du kan glömma enskilda ord eller allt.' },
        { p: 'För att kunna lyssna efter din tangent och skriva in texten ber datorn dig tillåta Mikrofon, Hjälpmedel och, för en egen tangent som fn, Inmatningsövervakning. Texten sätts in genom att den tillfälligt läggs i urklippet och klistras in där markören står. Det som låg i urklippet innan sparas då en kort stund i datorns minne och återställs efteråt; det skickas inte någonstans. Tilk läser inte vad du skriver i andra program och registrerar inte andra tangenttryck än den dikteringstangent du själv valt.' },
        { h3: 'Sammanfattning och AI-chatt' },
        { p: 'Den text du ber appen sammanfatta, eller frågar om, skickas via vår server till en AI-leverantör i Sverige som behandlar den för vår räkning och returnerar svaret. Vi sparar inte texten efter att svaret har skickats. Innehållet används inte för att träna modeller. Du chattar med en AI, inte med en människa.' },
        { h3: 'Digitala möten' },
        { p: 'Om du låter Tilk delta i ett digitalt möte (t.ex. Zoom, Teams eller Meet) går en mötesbot med. Ljud och text hanteras tillfälligt av en leverantör som lagrar i en EU-region och raderas hos leverantören direkt efter att vi hämtat dem. Leverantörens huvudsakliga verksamhet finns i USA, och överföringen sker med EU-kommissionens standardavtalsklausuler. Mötets adress och leverantörens tekniska loggar kan finnas kvar hos leverantören (loggar i 30 dagar, mötesadressen utan fast tidsgräns). Därefter ligger transkriptionen och sammanfattningen hos oss i databasen, till dig, tills du eller din organisation raderar mötet. Det är ett undantag från att allt ligger på din enhet. Du ansvarar för att informera övriga deltagare om att mötet spelas in och för att du har rätt att göra det.' },
        { h3: 'Koppling till din dator' },
        { p: 'Om du kopplar en dator skickas dina möten från telefonen till datorn via en krypterad brevlåda på vår server. Innehållet krypteras på din telefon med nycklar som bara din telefon och din dator har, så vi kan inte läsa det. Brevlådan raderas automatiskt efter högst 30 dagar och när du tar bort kopplingen. På datorn lagras mötena krypterat.' },
        { p: 'Du bestämmer vilka möten som skickas till datorn och kan ta bort dem. Du kan koppla bort datorn och radera alla möten, all dikteringshistorik och allt minne på den.' },
        { h3: 'Koppling till AI-assistent på datorn (valfritt)' },
        { p: 'Om du själv väljer att lägga till Tilk i en AI-assistent på din dator (till exempel Claude Desktop) kan assistenten söka och läsa dina möten. Det sker bara lokalt på din dator och bara som läsning: assistenten kan inte ändra eller radera något. Det assistenten läser skickas vidare till assistentens leverantör när du ställer frågor, enligt den leverantörens villkor och integritetspolicy, inte våra. Tilks skydd gäller alltså inte längre för den text som har skickats vidare, och den kan inte hämtas tillbaka när du stänger av funktionen. Funktionen är avstängd tills du själv slår på den. För företagsorganisationer är datorkopplingen avstängd som standard och styrs av organisationens administratör; utan koppling finns inga möten på datorn som assistenten kan läsa.' },
        { h3: 'Uppdateringar av datorappen' },
        { p: 'Datorappen kontrollerar med jämna mellanrum om det finns en ny version hos tilk.app och hämtar den från vår leverantör av filhosting. Då behandlas din IP-adress tekniskt för att leverera filen. Kontrollen innehåller ingen information om dig eller ditt konto.' },
      ],
    },
    {
      h: '5. Mottagare (kategorier)',
      blocks: [
        { p: 'Vi delar personuppgifter endast med leverantörer som behandlar dem för vår räkning enligt personuppgiftsbiträdesavtal:' },
        {
          ul: [
            'leverantör av tal-till-text och AI-sammanfattning (Sverige),',
            'leverantör av databas och användarhantering (molntjänst, databasen i EU-region; leverantören kan nås även från länder utanför EU, med standardavtalsklausuler),',
            'leverantör av digitala möten (mötesbot, lagring i EU-region, huvudsaklig verksamhet i USA, med standardavtalsklausuler),',
            'leverantör av e-postutskick (endast för organisationskunder),',
            'leverantör av webbhotell, domänhantering och filhosting för vår webbplats och våra nedladdningar,',
            'leverantör av webbanalys (endast om du tillåter det i cookie-rutan).',
          ],
        },
        { p: 'Apple (App Store, köp och aviseringar) är självständigt personuppgiftsansvarig för sin del och behandlar inte uppgifter för vår räkning.' },
        { p: 'Leverantörerna behåller tekniska loggar kort tid. Namn på leverantörer och underbiträden, deras behandlingsland och vilka uppgifter de får se lämnas på begäran till contact@tilk.app, och finns i en bilaga till vårt personuppgiftsbiträdesavtal. Vi kan också lämna ut uppgifter om lagen kräver det.' },
      ],
    },
    {
      h: '6. Överföring utanför EU/EES',
      blocks: [
        { p: 'Vi eftersträvar leverantörer inom EU/EES. Om en leverantör eller dess underbiträde behandlar uppgifter utanför EU/EES, till exempel leverantören av webbanalys eller en molnleverantörs koncernbolag, sker det bara med lagligt skydd, till exempel EU-kommissionens standardavtalsklausuler eller ett beslut om adekvat skyddsnivå.' },
      ],
    },
    {
      h: '7. Hur länge vi sparar uppgifter',
      blocks: [
        {
          table: {
            head: ['Uppgift', 'Lagringstid'],
            rows: [
              ['Inspelningar, utskrifter, sammanfattningar', 'På din enhet tills du tar bort dem (vi har ingen kopia)'],
              ['Krypterad brevlåda (datorkoppling)', 'Högst 30 dagar, eller tills du tar bort kopplingen'],
              ['Dikteringshistorik och minne på datorn', 'På din dator tills du raderar dem eller kopplar bort datorn (vi har ingen kopia)'],
              ['Ljud och text vid diktering hos oss', 'Sparas inte (bara räknare för tid och antal, så länge kontot finns)'],
              ['Text du ber appen sammanfatta, och frågor och svar i AI-chatten', 'Sparas inte hos oss efter att svaret skickats'],
              ['Digitala möten (transkription och sammanfattning, Enterprise)', 'Hos oss tills du eller din organisation raderar mötet. Hos mötesleverantören raderas ljud och text direkt efter att vi hämtat dem. Mötets adress och tekniska loggar kan finnas kvar där (loggar 30 dagar)'],
              ['Din ordlista', 'På din enhet. Skickas med som stavningshjälp vid utskrift men sparas inte hos oss'],
              ['Säkerhetskopior hos våra leverantörer', 'Raderade uppgifter kan finnas kvar i en leverantörs säkerhetskopior tills dessa skrivs över'],
              ['Konto- och planuppgifter', 'Så länge kontot finns; raderas när du raderar kontot'],
              ['Gratiskonton utan organisation eller betalande plan som varit inaktiva i 90 dagar', 'Raderas automatiskt; avisering på telefonen 15 dagar innan'],
              ['Hash av enhetens identifierare och antal använda minuter, efter att ett gratiskonto raderats', 'Högst 6 månader, sedan raderas raden automatiskt. Går inte att koppla till dig eller något innehåll'],
              ['Anonyma svar från introduktionen', 'Sparas som dagliga räknare utan koppling till dig. Eftersom de inte går att knyta till dig kan vi inte radera just ditt svar'],
              ['Hashad IP-adress (datorkoppling)', 'Högst ett dygn'],
              ['Tekniska driftloggar', 'Kort tid (några dagar)'],
              ['Bokföringsunderlag för köp', 'Enligt bokföringslagen (normalt 7 år), hos Apple'],
            ],
          },
        },
      ],
    },
    {
      h: '8. Radera ditt konto',
      blocks: [
        { p: 'Du kan radera kontot i appen (Profil, sedan Radera konto). Då raderas dina konto-, plan- och användningsuppgifter hos oss, och digitala möten som ligger hos oss. Innehåll som ligger på din enhet raderar du själv genom att ta bort möten eller appen. På datorn finns en knapp för att koppla bort och radera lokal data. Säkerhetskopior av din enhet (till exempel i iCloud eller Time Machine) kan innehålla appens data och raderas separat av dig.' },
        { p: 'Att radera kontot avslutar inte din prenumeration hos Apple. Avsluta den separat i dina App Store-inställningar, se tilk.app/terms.' },
        { p: 'För konton som tillhör en företagsorganisation hanteras kontot av organisationens administratör, och organisationen ansvarar för mötesinnehållet. Det påverkar inte dina rättigheter enligt GDPR: du kan vända dig till organisationen eller till oss, så hjälper vi dig att nå rätt part.' },
      ],
    },
    {
      h: '9. Dina rättigheter',
      blocks: [
        { p: 'Enligt GDPR har du rätt till tillgång, rättelse, radering, begränsning, invändning och dataportabilitet. Du har rätt att invända mot behandling som grundar sig på berättigat intresse. Där behandlingen bygger på samtycke, till exempel besöksstatistik, kan du när som helst ta tillbaka det via Cookie-inställningar; det gäller framåt. Rättigheterna gäller även dig som förekommer i någon annans möte och saknar Tilk-konto.' },
        { p: 'Eftersom innehållet ligger på din enhet kan du själv exportera och radera det. När vi behandlar uppgifter som biträde åt en organisation skickar vi din begäran vidare till organisationen eller hjälper dig nå rätt part. Vissa rättigheter har begränsningar i lag, till exempel kan uppgifter behöva sparas för bokföring. Vissa uppgifter, som kontoidentifierare och planuppgifter, behövs för att tjänsten ska fungera. Kontakta oss på contact@tilk.app. Du har rätt att klaga till Integritetsskyddsmyndigheten (IMY), imy.se, eller till tillsynsmyndigheten i det land där du bor eller arbetar.' },
      ],
    },
    {
      h: '10. Cookies på webbplatsen',
      blocks: [
        { p: 'Tills du väljer annat laddas ingen analystjänst och inga analyscookies lagras på din enhet. Om du väljer "Acceptera alla" i cookie-rutan används besöksstatistik. Du kan ändra ditt val när som helst via "Cookie-inställningar" längst ned på sidan. Vilka cookies och andra lagringstekniker som används, av vem och hur länge, står i vår cookiepolicy på tilk.app/cookies.' },
      ],
    },
    {
      h: '11. Säkerhet',
      blocks: [
        { p: 'Vi skyddar uppgifter med kryptering vid överföring, åtkomstkontroll, minimerad lagring och begränsade behörigheter. Mötena krypteras på telefonen innan de skickas till datorn. Programuppdateringar till datorappen är digitalt signerade. Vi är inte certifierade enligt ISO 27001, men använder standardens principer som riktlinje för vårt säkerhetsarbete. Hittar du ett säkerhetsproblem, läs om hur du rapporterar det på tilk.app/security eller skriv till contact@tilk.app.' },
      ],
    },
    {
      h: '12. Barn',
      blocks: [
        { p: 'Tilk är avsett för personer som fyllt 18 år och riktar sig inte till barn. Vi samlar inte medvetet in uppgifter från personer under 18. Kontakta oss om du tror att någon under 18 har använt Tilk, så raderar vi kontot. Barn kan förekomma i andras inspelningar; den som spelar in ansvarar då för att ha rätt att göra det.' },
      ],
    },
    {
      h: '13. Ändringar',
      blocks: [
        { p: 'Vi kan uppdatera policyn. Vid väsentliga ändringar informerar vi i appen eller på webbplatsen. Datumet överst visar senaste version.' },
      ],
    },
    {
      h: '14. Kontakt',
      blocks: [{ p: 'Soors Ventures AB, Snickarvägen 12, 796 30 Älvdalen, contact@tilk.app.' }],
    },
  ],
}

/* ───────────────────────── Privacy Policy (en) ───────────────────────── */

export const PRIVACY_EN: LegalDoc = {
  title: 'Privacy Policy for Tilk',
  updatedLabel: 'Last updated:',
  updated: LEGAL_UPDATED_EN,
  sections: [
    {
      h: '1. Who we are',
      blocks: [
        { p: 'Soors Ventures AB, company no. 559558-8772, Snickarvägen 12, 796 30 Älvdalen, Sweden, provides Tilk. Contact: contact@tilk.app.' },
        { p: 'This policy covers the Tilk app (iPhone, iPad and Apple Watch), the Tilk desktop app and the website tilk.app.' },
        { h3: 'Who is responsible for what' },
        { p: 'We are the data controller for information about your account, your plan and your usage, purchase status from Apple, support, technical operation and security, and visitor statistics on the website.' },
        { p: 'You or your organisation decide over the content of your meetings (audio, transcripts, summaries and dictated text): you decide when something is recorded, who takes part and what the result is used for. For that content we process the data on your or your organisation’s instructions, as a processor, and only to deliver the features you ask for. This applies even if you use a free or personal plan in your business. If you use Tilk purely for private purposes, we process the content only to carry out what you ask.' },
        { p: 'If you or your organisation use Tilk in a business, you can get our data processing agreement by writing to contact@tilk.app. It applies regardless of which plan you have.' },
      ],
    },
    {
      h: '2. Summary',
      blocks: [
        {
          ul: [
            'Your recordings, transcripts and summaries are stored on your own device. We do not keep a copy on our servers, with exceptions described below: temporary processing when you ask the app to transcribe, dictate or summarise, the encrypted mailbox if you pair a computer, and digital meetings recorded for you by a meeting bot (Enterprise).',
            'We do not use your content to train AI models, and we do not sell personal data.',
            'You can delete your account directly in the app.',
          ],
        },
      ],
    },
    {
      h: '3. What data we process and why',
      blocks: [
        {
          table: {
            head: ['Data', 'Purpose', 'Legal basis'],
            rows: [
              ['Audio, transcripts and summaries you create in the app', 'Provide the service: turn speech into text, summarise, display and export', 'You or your organisation decide the basis (see below); we process as a processor'],
              ['Audio and text when dictating on the computer', 'Turn what you say into clean text written where the cursor is', 'As above'],
              ['Word list you add yourself', 'Help with the spelling of names and technical terms when transcribing', 'As above'],
              ['Account and plan data (account identifier, chosen plan, organisation membership if any, minutes used, date of last activity)', 'Give you the right plan and limits, validate purchases, prevent abuse', 'Contract; legitimate interest (Art. 6(1)(f))'],
              ['If you delete a free account: a one-way coded version (hash) of the device identifier and the number of minutes used, with no link to you or any content', 'Prevent the free minutes from being reset by deleting the account over and over', 'Legitimate interest (Art. 6(1)(f))'],
              ['Purchase information from Apple (subscription status)', 'Unlock paid features', 'Contract'],
              ['Technical information (app version, device type, error messages, technical operating logs) and a hashed IP address when a computer pairing starts', 'Operation, security, troubleshooting and abuse protection', 'Legitimate interest'],
              ['Usage counters for dictation (number and duration, not the content)', 'Enforce plan limits and protect against abuse', 'Contract; legitimate interest'],
              ['Optional answers in the introduction (what you want to use Tilk for, what matters most and how you heard about Tilk). They are sent once as an anonymous counter, only if you answer: with no account identifier, device identifier or exact time', 'Understand which needs and channels matter and improve Tilk', 'Legitimate interest (Art. 6(1)(f))'],
              ['Email address and name if you provide them, or if you belong to a company organisation that receives email from us (for example an invitation)', 'Support and organisation administration', 'Contract; legitimate interest'],
              ['Microphone access (phone and computer)', 'Record and dictate', 'The operating system permission is technical access, not consent under the GDPR. The processing takes place to deliver the feature (contract). If you turn the permission off, recording and dictation do not work.'],
              ['Visitor statistics on the website, if you allow them in the cookie banner', 'Understand how the website is used and improve it', 'Consent (Art. 6(1)(a))'],
            ],
          },
        },
        { p: 'You do not need to provide a name or email address to use the basic features.' },
        { h3: 'Legal basis for meeting content' },
        { p: 'The fact that you have accepted our terms is not a legal basis for processing other people’s data in a meeting. You or your organisation must have that basis, for example legitimate interest, a contract with the participant or consent. We process the content according to your instructions.' },
        { h3: 'People who appear in meetings' },
        { p: 'You who record are responsible for informing participants about the recording before the meeting. We have a page for participants at tilk.app/en/participants with a text you can show or read out. If you have been recorded and want to know more or exercise your rights, write to contact@tilk.app, even if you have no Tilk account. We will help you get in touch with the person who recorded, since it is usually that person or their organisation that is responsible for the data.' },
        { h3: 'Sensitive data' },
        { p: 'Tilk is a general meeting tool and is not intended for healthcare, public authority work or other activity that requires special safeguards. Meetings may still contain information about, for example, health, trade union membership or offences. Such data may only be processed if you or your organisation have a valid basis under Article 9 or 10 of the GDPR. We do no special processing of it, and the voice is not used to identify anyone.' },
      ],
    },
    {
      h: '4. How your recordings and texts are processed',
      blocks: [
        { h3: 'Transcription' },
        { p: 'When you transcribe, the audio is sent encrypted to a provider that processes it on our behalf. Audio is transcribed by a Swedish provider in Sweden. The audio is used only to create the text and is not stored by us.' },
        { h3: 'Dictation on the computer' },
        { p: 'While you hold the dictation key, audio is recorded from the computer microphone and sent encrypted through our server to the provider for transcription and clean-up (removing filler sounds such as "um" and "uh", and adjusting numbers and punctuation). Audio and text are not stored by us, only counters for time and number. The text is then inserted into the app where the cursor is. If transcription fails, the audio is kept encrypted on your computer so you can try again.' },
        { p: 'The history of your latest dictations is stored encrypted on your computer and you can delete it at any time. The memory that learns how you speak and write (words you corrected) is created from your own corrections, stays only on your computer and is not sent to us. The word list you add yourself is however sent along as a spelling aid when transcribing. You can forget single words or everything.' },
        { p: 'To listen for your key and insert the text, the computer asks you to allow Microphone, Accessibility and, for a custom key such as fn, Input Monitoring. The text is inserted by briefly placing it on the clipboard and pasting it where the cursor is. What was on the clipboard before is then held for a short time in the computer’s memory and restored afterwards; it is not sent anywhere. Tilk does not read what you type in other apps and does not register any keystrokes other than the dictation key you chose yourself.' },
        { h3: 'Summaries and AI chat' },
        { p: 'The text you ask the app to summarise, or ask about, is sent through our server to an AI provider in Sweden that processes it on our behalf and returns the answer. We do not store the text after the answer has been sent. The content is not used to train models. You are chatting with an AI, not a person.' },
        { h3: 'Digital meetings' },
        { p: 'If you let Tilk join a digital meeting (for example Zoom, Teams or Meet), a meeting bot joins. Audio and text are handled temporarily by a provider that stores in an EU region and are deleted at the provider right after we have fetched them. The provider’s main operations are in the United States, and the transfer relies on the European Commission’s standard contractual clauses. The address of the meeting and the provider’s technical logs may remain with the provider (logs for 30 days, the meeting address without a fixed time limit). After that, the transcript and summary are kept with us in the database, for you, until you or your organisation delete the meeting. This is an exception to everything being on your device. You are responsible for informing the other participants that the meeting is recorded and for having the right to do so.' },
        { h3: 'Pairing with your computer' },
        { p: 'If you pair a computer, your meetings are sent from the phone to the computer through an encrypted mailbox on our server. The content is encrypted on your phone with keys that only your phone and your computer have, so we cannot read it. The mailbox is deleted automatically after at most 30 days and when you remove the pairing. On the computer, meetings are stored encrypted.' },
        { p: 'You decide which meetings are sent to the computer and can remove them. You can disconnect the computer and delete all meetings, all dictation history and all memory on it.' },
        { h3: 'Connecting an AI assistant on your computer (optional)' },
        { p: 'If you choose to add Tilk to an AI assistant on your computer (for example Claude Desktop), the assistant can search and read your meetings. This happens only locally on your computer and read-only: the assistant cannot change or delete anything. What the assistant reads is passed on to the assistant provider when you ask questions, under that provider’s terms and privacy policy, not ours. Tilk’s protection therefore no longer applies to the text that has been passed on, and it cannot be taken back when you turn the feature off. The feature is off until you turn it on yourself. For company organisations, computer pairing is off by default and is controlled by the organisation’s administrator; without pairing there are no meetings on the computer for the assistant to read.' },
        { h3: 'Updates of the desktop app' },
        { p: 'The desktop app periodically checks whether a new version is available at tilk.app and downloads it from our file hosting provider. Your IP address is then processed technically to deliver the file. The check contains no information about you or your account.' },
      ],
    },
    {
      h: '5. Recipients (categories)',
      blocks: [
        { p: 'We share personal data only with providers that process it on our behalf under data processing agreements:' },
        {
          ul: [
            'provider of speech-to-text and AI summaries (Sweden),',
            'provider of database and user management (cloud service, database in an EU region; the provider can also be reached from countries outside the EU, under standard contractual clauses),',
            'provider of digital meetings (meeting bot, storage in an EU region, main operations in the United States, under standard contractual clauses),',
            'provider of email delivery (only for organisation customers),',
            'provider of web hosting, domain management and file hosting for our website and downloads,',
            'provider of web analytics (only if you allow it in the cookie banner).',
          ],
        },
        { p: 'Apple (App Store, purchases and notifications) is an independent controller for its part and does not process data on our behalf.' },
        { p: 'Providers keep technical logs for a short time. The names of providers and sub-processors, the countries where they process data and which data they can see are provided on request to contact@tilk.app, and are in an annex to our data processing agreement. We may also disclose data if required by law.' },
      ],
    },
    {
      h: '6. Transfers outside the EU/EEA',
      blocks: [
        { p: 'We prefer providers within the EU/EEA. If a provider or its sub-processor processes data outside the EU/EEA, for example the web analytics provider or the group companies of a cloud provider, this takes place only with lawful safeguards, such as the European Commission’s standard contractual clauses or an adequacy decision.' },
      ],
    },
    {
      h: '7. How long we keep data',
      blocks: [
        {
          table: {
            head: ['Data', 'Retention'],
            rows: [
              ['Recordings, transcripts, summaries', 'On your device until you delete them (we have no copy)'],
              ['Encrypted mailbox (computer pairing)', 'At most 30 days, or until you remove the pairing'],
              ['Dictation history and memory on the computer', 'On your computer until you delete them or disconnect the computer (we have no copy)'],
              ['Audio and text from dictation at our side', 'Not stored (only counters for time and number, as long as the account exists)'],
              ['Text you ask the app to summarise, and questions and answers in the AI chat', 'Not stored by us after the answer has been sent'],
              ['Digital meetings (transcript and summary, Enterprise)', 'With us until you or your organisation delete the meeting. At the meeting provider, audio and text are deleted right after we have fetched them. The meeting address and technical logs may remain there (logs for 30 days)'],
              ['Your word list', 'On your device. Sent along as a spelling aid when transcribing but not stored by us'],
              ['Backups at our providers', 'Deleted data may remain in a provider’s backups until they are overwritten'],
              ['Account and plan data', 'As long as the account exists; deleted when you delete the account'],
              ['Free accounts without an organisation or paid plan that have been inactive for 90 days', 'Deleted automatically; notification on the phone 15 days before'],
              ['Hash of the device identifier and the number of minutes used, after a free account has been deleted', 'At most 6 months, then the row is deleted automatically. Cannot be linked to you or any content'],
              ['Anonymous answers from the introduction', 'Kept as daily counters with no link to you. Because they cannot be linked to you, we cannot delete your individual answer'],
              ['Hashed IP address (computer pairing)', 'At most one day'],
              ['Technical operating logs', 'A short time (a few days)'],
              ['Accounting records for purchases', 'As required by the Swedish Bookkeeping Act (normally 7 years), at Apple'],
            ],
          },
        },
      ],
    },
    {
      h: '8. Deleting your account',
      blocks: [
        { p: 'You can delete your account in the app (Profile, then Delete account). Your account, plan and usage data, and digital meetings kept with us, are then deleted at our side. Content on your device is deleted by you by removing meetings or the app. The desktop app has a button to disconnect and delete local data. Backups of your device (for example in iCloud or Time Machine) may contain the app’s data and are deleted separately by you.' },
        { p: 'Deleting the account does not end your subscription with Apple. End it separately in your App Store settings, see tilk.app/en/terms.' },
        { p: 'For accounts belonging to a company organisation, the account is managed by the organisation’s administrator, and the organisation is responsible for the meeting content. This does not affect your rights under the GDPR: you can turn to the organisation or to us, and we will help you reach the right party.' },
      ],
    },
    {
      h: '9. Your rights',
      blocks: [
        { p: 'Under the GDPR you have the right of access, rectification, erasure, restriction, objection and data portability. You have the right to object to processing based on legitimate interest. Where processing is based on consent, for example visitor statistics, you can withdraw it at any time via Cookie settings; it applies going forward. The rights also apply to you if you appear in someone else’s meeting and have no Tilk account.' },
        { p: 'Because the content is on your device, you can export and delete it yourself. When we process data as a processor for an organisation, we pass your request on to the organisation or help you reach the right party. Some rights have limits in law, for example data may have to be kept for bookkeeping. Some data, such as the account identifier and plan data, is needed for the service to work. Contact us at contact@tilk.app. You have the right to lodge a complaint with the Swedish Authority for Privacy Protection (IMY), imy.se, or with the supervisory authority in the country where you live or work.' },
      ],
    },
    {
      h: '10. Cookies on the website',
      blocks: [
        { p: 'Until you choose otherwise, no analytics service is loaded and no analytics cookies are stored on your device. If you choose "Accept all" in the cookie banner, visitor statistics are used. You can change your choice at any time via "Cookie settings" at the bottom of the page. Which cookies and other storage technologies are used, by whom and for how long is described in our cookie policy at tilk.app/en/cookies.' },
      ],
    },
    {
      h: '11. Security',
      blocks: [
        { p: 'We protect data with encryption in transit, access control, minimised storage and limited permissions. Meetings are encrypted on the phone before they are sent to the computer. Software updates for the desktop app are digitally signed. We are not certified under ISO 27001, but use the principles of the standard as a guideline for our security work. If you find a security problem, read how to report it at tilk.app/security or write to contact@tilk.app.' },
      ],
    },
    {
      h: '12. Children',
      blocks: [
        { p: 'Tilk is not aimed at children under 13, and we do not knowingly collect data from them. Contact us if you believe a child has provided data.' },
      ],
    },
    {
      h: '13. Changes',
      blocks: [
        { p: 'We may update this policy. For material changes we will inform you in the app or on the website. The date at the top shows the latest version.' },
      ],
    },
    {
      h: '14. Contact',
      blocks: [{ p: 'Soors Ventures AB, Snickarvägen 12, 796 30 Älvdalen, Sweden, contact@tilk.app.' }],
    },
  ],
}

/* ───────────────────────── Användarvillkor (sv) ───────────────────────── */

export const TERMS_SV: LegalDoc = {
  title: 'Användarvillkor för Tilk',
  updatedLabel: 'Senast uppdaterad:',
  updated: LEGAL_UPDATED_SV,
  sections: [
    {
      h: '1. Allmänt',
      blocks: [
        { p: 'Dessa användarvillkor ("Villkor") reglerar din användning av Tilk ("Tjänsten"), som tillhandahålls av Soors Ventures AB, org.nr 559558-8772 ("vi", "oss", "vår"). Du godkänner Villkoren när du accepterar dem i appen eller när du installerar och börjar använda Tilk. Vi sparar vilken version du godkände och när. Hur vi behandlar personuppgifter står i vår integritetspolicy, som är information och inte ett avtal.' },
        { p: 'Villkoren gäller både dig som konsument och dig som använder Tilk i din verksamhet. Det som bara gäller konsumenter eller bara företag anges i texten. Godkänner du Villkoren för en organisations räkning intygar du att du har rätt att företräda den.' },
        { p: 'Om din organisation har ett särskilt avtal med oss gäller det avtalet före dessa Villkor där de skiljer sig åt.' },
        { p: 'Använder du eller din organisation Tilk i en verksamhet och behandlar personuppgifter i mötena, bestämmer ni över innehållet och vi behandlar det som personuppgiftsbiträde. Vårt personuppgiftsbiträdesavtal skickas på begäran till contact@tilk.app och gäller oavsett plan.' },
      ],
    },
    {
      h: '2. Vad är Tilk?',
      blocks: [
        { p: 'Tilk hjälper dig att göra anteckningar av möten och tal. Tjänsten omfattar:' },
        {
          ul: [
            'appen Tilk för iPhone, iPad och Apple Watch,',
            'Tilk för dator (Mac, senare Windows), där du kan diktera i andra program och ha dina möten tillgängliga,',
            'ett valfritt tillägg som låter en AI-assistent på din dator läsa dina möten,',
            'webbplatsen tilk.app.',
          ],
        },
        { p: 'Tilk spelar in och transkriberar ljud, sammanfattar möten med AI och sparar dina inspelningar, utskrifter och sammanfattningar på din enhet.' },
      ],
    },
    {
      h: '3. Ålderskrav',
      blocks: [
        { p: 'Du måste vara minst 18 år för att använda Tilk.' },
      ],
    },
    {
      h: '4. Konto, planer och betalning',
      blocks: [
        { h3: '4.1 Planer' },
        {
          ul: [
            'Free: 60 minuter första månaden, därefter 30 minuter per månad (gratis).',
            'Basic: 300 minuter per månad (49 kr/mån).',
            'Pro: 1 000 minuter per månad (149 kr/mån).',
            'Enterprise: anpassade paket för organisationer (från 499 kr/mån).',
          ],
        },
        { p: 'Minutantalet delas mellan alla funktioner i ditt konto, inklusive diktering på dator. Funktioner och priser kan skilja sig mellan planer och visas i appen och på tilk.app/pricing.' },
        { h3: '4.2 Betalning' },
        {
          ul: [
            'Köp i appen hanteras av Apple och styrs även av Apples villkor. Prenumerationer förnyas automatiskt tills du avbryter dem.',
            'Du kan avbryta när som helst i dina App Store-inställningar. Återbetalningar hanteras av Apple enligt deras regler, se 4.4.',
            'Enterprise faktureras enligt avtal med organisationen.',
          ],
        },
        { h3: '4.4 Ångerrätt, reklamation och återbetalning (konsumenter)' },
        { p: 'Du köper Tilk via Apple. Apple hanterar betalningen, ångerrätten och återbetalningar enligt sina villkor. Som konsument kan du ha lagstadgad ångerrätt (normalt 14 dagar) och rätt att reklamera fel i en digital tjänst, till exempel rätt till avhjälpande, prisavdrag eller hävning. Det är fyra olika saker: att avsluta prenumerationen, att ångra ett köp, att reklamera ett fel och att radera kontot. Ingen av dem ersätter de andra.' },
        {
          ul: [
            'Avsluta en prenumeration: https://support.apple.com/sv-se/118428',
            'Ångra ett köp eller begära återbetalning: https://reportaproblem.apple.com och https://support.apple.com/sv-se/118223',
            'Apples villkor för Sverige, inklusive information om ångerrätten: https://www.apple.com/legal/internet-services/itunes/se/terms.html',
          ],
        },
        { p: 'Fungerar Tilk inte som avtalat, till exempel om du har betalat men inte kan använda dina minuter, kontakta oss på contact@tilk.app så hjälper vi dig. Du kan också vända dig till Allmänna reklamationsnämnden (se avsnitt 13).' },
        { h3: '4.3 Användningsgränser' },
        { p: 'Minuter räknas per kalendermånad. När din gräns är nådd kan nya inspelningar och dikteringar blockeras tills nästa månad eller tills du byter plan. Priser som visas i appen är de du betalar via Apple.' },
      ],
    },
    {
      h: '5. Tilk för dator',
      blocks: [
        { p: 'Tilk för dator förutsätter ett Tilk-konto med giltig plan och att datorn kopplas till Tilk på din telefon. Vi ger dig en icke-exklusiv, icke-överlåtbar rätt att installera och använda programmet för eget bruk eller i din verksamhet så länge du har ett konto. Du får inte kopiera, sälja vidare, ändra eller bakåtkompilera programmet (utom där lagen ger dig rätt till det och utom sådan säkerhetsforskning som vi tillåter på tilk.app/security), kringgå gränser eller åtkomstkontroller, eller använda programmet för olaglig verksamhet.' },
        { p: 'Programmet kontrollerar om det finns en ny version och installerar den när du godkänner det. Funktioner kan ändras eller tas bort enligt avsnitt 12. Delar av programmet omfattas av egna licenser för öppen källkod, som du hittar i programmet under Inställningar, Om Tilk.' },
        { p: 'Om du lägger till Tilk i en AI-assistent på din dator ansvarar du för att du har rätt att göra det och för att följa den leverantörens villkor. Vi ansvarar inte för tredje parts tjänster.' },
      ],
    },
    {
      h: '6. Användning av tjänsten',
      blocks: [
        { h3: '6.1 Tillåten användning' },
        { ul: ['Spela in och transkribera egna möten och samtal där du har rätt att göra det.', 'Sammanfatta, dela och exportera dina egna inspelningar och texter, på eget ansvar.', 'Diktera egen text.'] },
        { h3: '6.2 Förbjuden användning' },
        {
          ul: [
            'Avlyssna eller spela in samtal du inte själv deltar i.',
            'Dela innehåll som bryter mot sekretess eller andras rättigheter.',
            'Använda Tjänsten för olagliga ändamål.',
            'Försöka kringgå användningsgränser, dela ditt konto med andra eller störa Tjänsten.',
            'Kopiera eller bakåtkompilera appen (utom där lagen tillåter det och utom sådan säkerhetsforskning som vi tillåter på tilk.app/security).',
          ],
        },
        { h3: '6.3 Allmänt mötesverktyg, känsliga uppgifter och AI' },
        { p: 'Tilk är ett allmänt mötesverktyg och är inte avsett för vård, myndighetsutövning eller annan verksamhet som kräver särskilda säkerhetsåtgärder. Spela inte in eller behandla särskilda kategorier av personuppgifter (till exempel hälsa, politiska åsikter, religion, fackligt medlemskap) eller uppgifter om lagöverträdelser om du inte har rätt grund för det och själv ansvarar för skyddsåtgärderna.' },
        { p: 'Använd inte Tilk för att dra slutsatser om människors känslor, eller för att fatta automatiska beslut om en person som får rättslig eller liknande betydande verkan. En människa ska alltid granska AI-genererade sammanfattningar innan de används.' },
      ],
    },
    {
      h: '7. Ditt ansvar för inspelningar',
      blocks: [
        { p: 'Du får bara använda Tilk för att spela in, transkribera och behandla samtal som du har rätt att behandla. Du ansvarar för att deltagarna får nödvändig information, och för att nödvändiga tillstånd, rättsliga grunder och sekretess-, avtals- och arbetsplatsregler följs. I Sverige är det i regel tillåtet att spela in ett samtal du själv deltar i, men personuppgiftsreglerna, sekretess eller avtal kan ändå kräva att du informerar deltagarna. Informera därför alltid deltagarna när inspelningen startar. På tilk.app/participants finns en text du kan visa. Skicka bara in mötesboten i möten som du själv deltar i.' },
        { p: 'Vi ansvarar för vår egen behandling av personuppgifter enligt lagen och integritetspolicyn. För hur du använder Tjänsten i övrigt ansvarar du.' },
      ],
    },
    {
      h: '8. Immateriella rättigheter',
      blocks: [
        { p: 'Mellan dig och oss behåller du eller din organisation de rättigheter ni har till innehåll som ni tillför Tjänsten. Vi gör inte anspråk på äganderätt till det. Du ger oss den begränsade rätt att behandla innehållet som krävs för att tillhandahålla de funktioner du ber om, enligt integritetspolicyn och eventuellt biträdesavtal. Vi använder inte innehållet för att träna AI-modeller. Innehåll som skapas i en organisation kan tillhöra organisationen enligt dess avtal med dig. Vi äger Tilk-appen, koden, varumärket och designen. Du får använda Tilk enligt dessa Villkor.' },
      ],
    },
    {
      h: '9. AI-genererat innehåll',
      blocks: [
        { p: 'Utskrifter och sammanfattningar skapas automatiskt och kan innehålla fel, missförstånd eller sakna delar. Kontrollera viktiga uppgifter, till exempel namn, siffror, beslut och datum, innan du litar på dem. En sammanfattning kan utelämna viktig information. När du använder AI-chatten pratar du med en AI, inte med en människa. Vi garanterar inte att utskrifter är helt korrekta, att sammanfattningar är kompletta eller att Tjänsten fungerar utan avbrott.' },
      ],
    },
    {
      h: '10. Ansvarsbegränsning',
      blocks: [
        { p: 'Tjänsten tillhandahålls i befintligt skick. I den utsträckning lagen tillåter ansvarar vi inte för förlorade data, felaktiga utskrifter, missade inspelningar, indirekta skador eller förlorad vinst, eller för tjänster och fel hos tredje part som du själv valt att koppla till Tilk.' },
        { p: 'Vårt sammanlagda ansvar är begränsat till det högre av vad du betalat för Tilk de senaste tolv månaderna och 1 000 kronor. Begränsningen gäller inte vid uppsåt eller grov vårdslöshet. Dina rättigheter som konsument enligt tvingande lag påverkas inte, inte heller rätten till ersättning enligt artikel 82 i GDPR. Ansvar för behandling av personuppgifter i företagsavtal regleras i personuppgiftsbiträdesavtalet.' },
        { p: 'Eftersom dina inspelningar ligger på din enhet ansvarar du för att ta säkerhetskopior av sådant du vill behålla.' },
      ],
    },
    {
      h: '11. Avsluta och radera',
      blocks: [
        { h3: '11.1 Du kan avsluta' },
        {
          ul: [
            'Avsluta prenumerationen i App Store-inställningarna (se 4.4). Att radera kontot avslutar inte prenumerationen.',
            'Radera ditt konto i appen (Profil, sedan Radera konto). Då raderas dina konto-, plan- och användningsuppgifter hos oss.',
            'Koppla bort datorn i Tilk för dator och radera lokal data, och ta därefter bort programmet.',
            'Sluta använda Tjänsten.',
          ],
        },
        { p: 'Innehåll som ligger på dina enheter finns kvar tills du själv raderar det.' },
        { h3: '11.2 Vi kan avsluta' },
        {
          ul: [
            'Vi kan stänga av ett konto tillfälligt av säkerhetsskäl, till exempel vid misstänkt missbruk, och förklarar då varför.',
            'Vid ett väsentligt brott mot Villkoren kan vi stänga av eller radera kontot. Vid mindre överträdelser får du först möjlighet att rätta dig. Där det är lämpligt och lagligt får du tillfälle att spara ditt innehåll.',
            'Gratiskonton utan organisation eller betalande plan som varit inaktiva i 90 dagar raderas automatiskt, efter en avisering 15 dagar innan. Som aktivitet räknas att appen använder våra tjänster. På servern finns då bara konto- och användningsuppgifter; innehåll på din enhet påverkas inte.',
            'När ett gratiskonto raderas, av dig eller automatiskt, sparar vi under högst sex månader en enkelriktad kodad version av enhetens identifierare och antal använda minuter, utan koppling till dig eller något innehåll. Det görs för att gratisminuterna inte ska kunna återställas genom att radera kontot om och om igen. Ett nytt gratiskonto på samma enhet startar då med de minuter som redan använts.',
            'Vi kan avsluta Tjänsten helt med minst 30 dagars varsel. Vi informerar då i appen och på webbplatsen, och du får tid att spara ditt innehåll. Den supportperiod för säkerhetsuppdateringar som anges på tilk.app/security gäller så länge produkten tillhandahålls.',
          ],
        },
        { h3: '11.3 Organisationskonton' },
        { p: 'I ett organisationskonto hanterar organisationens administratör medlemskap och organisationens material. Det påverkar inte din lagstadgade rätt som enskild person. Se integritetspolicyn om hur du utövar dina rättigheter.' },
      ],
    },
    {
      h: '12. Ändringar i Villkoren',
      blocks: [
        { p: 'Vi kan uppdatera Villkoren och ändra eller ta bort funktioner, men bara av sakliga skäl: för att förbättra säkerheten, följa ändrade lagkrav, upprätthålla teknisk kompatibilitet, ta bort en funktion som inte längre kan tillhandahållas, eller utveckla Tjänsten.' },
        { p: 'Vi meddelar väsentliga ändringar i appen eller via e-post om vi har din adress, normalt minst 30 dagar innan de börjar gälla. Om en ändring försämrar Tjänsten för dig mer än obetydligt kan du som konsument säga upp avtalet utan kostnad, och dina rättigheter enligt tvingande lag påverkas inte. Ändringar som inte försämrar för dig gäller när du fortsätter använda Tilk.' },
      ],
    },
    {
      h: '13. Lagval och tvister',
      blocks: [
        { p: 'Svensk lag gäller. Tvister prövas av svensk domstol, om inte tvingande konsumentlagstiftning föreskriver annat. Om du är konsument i ett annat land behåller du det skydd som följer av tvingande regler i ditt hemland.' },
        { p: 'Som konsument kan du även vända dig till Allmänna reklamationsnämnden (ARN), Box 174, 101 23 Stockholm, www.arn.se.' },
        { p: 'Villkoren finns på svenska och engelska. Vid skillnad gäller den svenska versionen, utan att konsumenters tvingande rättigheter påverkas.' },
      ],
    },
    {
      h: '14. Kontakt',
      blocks: [
        { p: 'Soors Ventures AB, Snickarvägen 12, 796 30 Älvdalen. Organisationsnummer 559558-8772. E-post: contact@tilk.app.' },
      ],
    },
  ],
}

/* ───────────────────────── Terms of Service (en) ───────────────────────── */

export const TERMS_EN: LegalDoc = {
  title: 'Terms of Service for Tilk',
  updatedLabel: 'Last updated:',
  updated: LEGAL_UPDATED_EN,
  sections: [
    {
      h: '1. General',
      blocks: [
        { p: 'These terms of service ("Terms") govern your use of Tilk (the "Service"), provided by Soors Ventures AB, company no. 559558-8772 ("we", "us", "our"). You accept the Terms when you accept them in the app or when you install and start using Tilk. We record which version you accepted and when. How we process personal data is described in our privacy policy, which is information and not a contract.' },
        { p: 'The Terms apply both to you as a consumer and to you using Tilk in your business. What applies only to consumers or only to businesses is stated in the text. If you accept the Terms on behalf of an organisation, you confirm that you have the authority to represent it.' },
        { p: 'If your organisation has a separate agreement with us, that agreement takes precedence over these Terms where they differ.' },
        { p: 'If you or your organisation use Tilk in a business and process personal data in meetings, you decide over the content and we process it as a processor. Our data processing agreement is sent on request to contact@tilk.app and applies regardless of plan.' },
      ],
    },
    {
      h: '2. What is Tilk?',
      blocks: [
        { p: 'Tilk helps you take notes from meetings and speech. The Service includes:' },
        {
          ul: [
            'the Tilk app for iPhone, iPad and Apple Watch,',
            'Tilk for desktop (Mac, Windows later), where you can dictate in other apps and keep your meetings available,',
            'an optional extension that lets an AI assistant on your computer read your meetings,',
            'the website tilk.app.',
          ],
        },
        { p: 'Tilk records and transcribes audio, summarises meetings with AI and stores your recordings, transcripts and summaries on your device.' },
      ],
    },
    {
      h: '3. Age requirement',
      blocks: [
        { p: 'You must be at least 18 years old to use Tilk.' },
      ],
    },
    {
      h: '4. Account, plans and payment',
      blocks: [
        { h3: '4.1 Plans' },
        {
          ul: [
            'Free: 60 minutes the first month, then 30 minutes per month (free).',
            'Basic: 300 minutes per month (SEK 49/month).',
            'Pro: 1,000 minutes per month (SEK 149/month).',
            'Enterprise: custom packages for organisations (from SEK 499/month).',
          ],
        },
        { p: 'The minutes are shared across all features of your account, including dictation on the computer. Features and prices may differ between plans and are shown in the app and at tilk.app/en/pricing.' },
        { h3: '4.2 Payment' },
        {
          ul: [
            'Purchases in the app are handled by Apple and are also governed by Apple’s terms. Subscriptions renew automatically until you cancel them.',
            'You can cancel at any time in your App Store settings. Refunds are handled by Apple under its rules, see 4.4.',
            'Enterprise is invoiced under an agreement with the organisation.',
          ],
        },
        { h3: '4.4 Right of withdrawal, complaints and refunds (consumers)' },
        { p: 'You buy Tilk through Apple. Apple handles the payment, the right of withdrawal and refunds under its terms. As a consumer you may have a statutory right of withdrawal (normally 14 days) and a right to complain about defects in a digital service, for example the right to have it remedied, a price reduction or termination. These are four different things: ending the subscription, withdrawing from a purchase, complaining about a defect and deleting the account. None of them replaces the others.' },
        {
          ul: [
            'Cancel a subscription: https://support.apple.com/en-us/118428',
            'Withdraw from a purchase or request a refund: https://reportaproblem.apple.com and https://support.apple.com/en-us/118223',
            'Apple’s terms for Sweden, including information about the right of withdrawal: https://www.apple.com/legal/internet-services/itunes/se/terms.html',
          ],
        },
        { p: 'If Tilk does not work as agreed, for example if you have paid but cannot use your minutes, contact us at contact@tilk.app and we will help you. You can also turn to the Swedish National Board for Consumer Disputes (see section 13).' },
        { h3: '4.3 Usage limits' },
        { p: 'Minutes are counted per calendar month. When your limit is reached, new recordings and dictations may be blocked until next month or until you change plan. Prices shown in the app are the prices you pay through Apple.' },
      ],
    },
    {
      h: '5. Tilk for desktop',
      blocks: [
        { p: 'Tilk for desktop requires a Tilk account with a valid plan and that the computer is paired with Tilk on your phone. We grant you a non-exclusive, non-transferable right to install and use the program for your own use or in your business for as long as you have an account. You may not copy, resell, modify or reverse-engineer the program (except where the law gives you the right and except for security research that we allow at tilk.app/en/security), circumvent limits or access controls, or use the program for unlawful activity.' },
        { p: 'The program checks for new versions and installs them when you approve. Features may change or be removed under section 12. Parts of the program are covered by their own open source licences, which you find in the program under Settings, About Tilk.' },
        { p: 'If you add Tilk to an AI assistant on your computer, you are responsible for having the right to do so and for following that provider’s terms. We are not responsible for third-party services.' },
      ],
    },
    {
      h: '6. Use of the service',
      blocks: [
        { h3: '6.1 Permitted use' },
        { ul: ['Record and transcribe your own meetings and conversations where you have the right to do so.', 'Summarise, share and export your own recordings and texts, at your own responsibility.', 'Dictate your own text.'] },
        { h3: '6.2 Prohibited use' },
        {
          ul: [
            'Eavesdrop on or record conversations you do not take part in yourself.',
            'Share content that breaches confidentiality or the rights of others.',
            'Use the Service for unlawful purposes.',
            'Try to circumvent usage limits, share your account with others or disrupt the Service.',
            'Copy or reverse-engineer the app (except where the law permits and except for security research that we allow at tilk.app/en/security).',
          ],
        },
        { h3: '6.3 General meeting tool, sensitive data and AI' },
        { p: 'Tilk is a general meeting tool and is not intended for healthcare, public authority work or other activity that requires special security measures. Do not record or process special categories of personal data (for example health, political opinions, religion, trade union membership) or data about offences unless you have a valid basis and are yourself responsible for the safeguards.' },
        { p: 'Do not use Tilk to draw conclusions about people’s emotions, or to make automated decisions about a person with legal or similarly significant effect. A human must always review AI-generated summaries before they are used.' },
      ],
    },
    {
      h: '7. Your responsibility for recordings',
      blocks: [
        { p: 'You may only use Tilk to record, transcribe and process conversations that you have the right to process. You are responsible for making sure participants receive the necessary information, and for following the required permissions, legal bases and confidentiality, contract and workplace rules. In Sweden it is generally permitted to record a conversation you take part in yourself, but data protection rules, confidentiality or agreements may still require you to inform the participants. Always inform the participants when the recording starts. At tilk.app/en/participants there is a text you can show. Only send the meeting bot into meetings that you take part in yourself.' },
        { p: 'We are responsible for our own processing of personal data under the law and the privacy policy. For how you use the Service otherwise, you are responsible.' },
      ],
    },
    {
      h: '8. Intellectual property',
      blocks: [
        { p: 'Between you and us, you or your organisation keep the rights you have in content you bring to the Service. We make no claim of ownership to it. You give us the limited right to process the content that is needed to provide the features you ask for, under the privacy policy and any data processing agreement. We do not use the content to train AI models. Content created in an organisation may belong to the organisation under its agreement with you. We own the Tilk app, the code, the brand and the design. You may use Tilk in accordance with these Terms.' },
      ],
    },
    {
      h: '9. AI-generated content',
      blocks: [
        { p: 'Transcripts and summaries are created automatically and may contain errors, misunderstandings or omissions. Check important details, such as names, figures, decisions and dates, before relying on them. A summary may leave out important information. When you use the AI chat you are talking to an AI, not a person. We do not guarantee that transcripts are fully accurate, that summaries are complete or that the Service works without interruption.' },
      ],
    },
    {
      h: '10. Limitation of liability',
      blocks: [
        { p: 'The Service is provided as is. To the extent permitted by law, we are not liable for lost data, inaccurate transcripts, missed recordings, indirect damage or lost profit, or for third-party services and faults that you have chosen to connect to Tilk.' },
        { p: 'Our total liability is limited to the greater of what you have paid for Tilk during the last twelve months and SEK 1,000. The limitation does not apply in cases of intent or gross negligence. Your rights as a consumer under mandatory law are not affected, nor is the right to compensation under Article 82 of the GDPR. Liability for the processing of personal data in business agreements is regulated in the data processing agreement.' },
        { p: 'Because your recordings are stored on your device, you are responsible for keeping backups of anything you want to keep.' },
      ],
    },
    {
      h: '11. Ending and deleting',
      blocks: [
        { h3: '11.1 You can end' },
        {
          ul: [
            'Cancel the subscription in your App Store settings (see 4.4). Deleting the account does not end the subscription.',
            'Delete your account in the app (Profile, then Delete account). Your account, plan and usage data are then deleted at our side.',
            'Disconnect the computer in Tilk for desktop and delete local data, then remove the program.',
            'Stop using the Service.',
          ],
        },
        { p: 'Content stored on your devices remains until you delete it yourself.' },
        { h3: '11.2 We can end' },
        {
          ul: [
            'We may suspend an account temporarily for security reasons, for example suspected abuse, and will explain why.',
            'In the event of a material breach of the Terms we may suspend or delete the account. For minor breaches you first get a chance to put things right. Where appropriate and lawful you get the opportunity to save your content.',
            'Free accounts without an organisation or paid plan that have been inactive for 90 days are deleted automatically, after a notification 15 days before. Activity means that the app uses our services. The server then holds only account and usage data; content on your device is not affected.',
            'When a free account is deleted, by you or automatically, we keep for at most six months a one-way coded version of the device identifier and the number of minutes used, with no link to you or any content. This is so that the free minutes cannot be reset by deleting the account over and over. A new free account on the same device then starts with the minutes already used.',
            'We may end the Service entirely with at least 30 days’ notice. We will then inform you in the app and on the website, and you will have time to save your content. The support period for security updates stated at tilk.app/en/security applies for as long as the product is provided.',
          ],
        },
        { h3: '11.3 Organisation accounts' },
        { p: 'In an organisation account, the organisation’s administrator manages membership and the organisation’s material. This does not affect your statutory rights as an individual. See the privacy policy on how to exercise your rights.' },
      ],
    },
    {
      h: '12. Changes to the Terms',
      blocks: [
        { p: 'We may update the Terms and change or remove features, but only for objective reasons: to improve security, comply with changed legal requirements, maintain technical compatibility, remove a feature that can no longer be provided, or develop the Service.' },
        { p: 'We announce material changes in the app or by email if we have your address, normally at least 30 days before they take effect. If a change worsens the Service for you more than insignificantly, you can as a consumer terminate the agreement free of charge, and your rights under mandatory law are not affected. Changes that do not make things worse for you apply when you continue to use Tilk.' },
      ],
    },
    {
      h: '13. Governing law and disputes',
      blocks: [
        { p: 'Swedish law applies. Disputes are settled by Swedish courts, unless mandatory consumer law provides otherwise. If you are a consumer in another country, you keep the protection given by the mandatory rules of your home country.' },
        { p: 'As a consumer you may also turn to the Swedish National Board for Consumer Disputes (ARN), Box 174, 101 23 Stockholm, Sweden, www.arn.se.' },
        { p: 'The Terms exist in Swedish and English. If they differ, the Swedish version applies, without affecting consumers’ mandatory rights.' },
      ],
    },
    {
      h: '14. Contact',
      blocks: [
        { p: 'Soors Ventures AB, Snickarvägen 12, 796 30 Älvdalen, Sweden. Company no. 559558-8772. Email: contact@tilk.app.' },
      ],
    },
  ],
}

/* ───────────────────────── Säkerhet och produktinformation (CRA) ───────────────────────── */

export const SECURITY_SV: LegalDoc = {
  title: 'Säkerhet hos Tilk',
  updatedLabel: 'Senast uppdaterad:',
  updated: LEGAL_UPDATED_SV,
  sections: [
    {
      h: 'Rapportera en sårbarhet',
      blocks: [
        { p: 'Vi tar säkerheten på allvar. Har du hittat en sårbarhet i Tilk, mejla contact@tilk.app med rubriken "Säkerhet". Beskriv vad du hittat, vilken app och version, och hur vi kan återskapa det. Vi bekräftar att vi tagit emot din rapport inom tre arbetsdagar och återkommer sedan med en bedömning och en beräknad tidplan.' },
        { p: 'Maskinläsbar kontaktinformation finns på /.well-known/security.txt.' },
      ],
    },
    {
      h: 'Så hanterar vi din rapport',
      blocks: [
        { p: 'Vi bekräftar mottagandet, bedömer allvaret, rättar felet och publicerar information när användare hunnit uppdatera. Vi går gärna på samordnad publicering, normalt inom 90 dagar. Vi vidtar inga rättsliga åtgärder mot dig som rapporterar i god tro, inte tar del av andras data, inte stör tjänsten och ger oss rimlig tid att rätta.' },
        { h3: 'Vad som omfattas och vad som är tillåtet' },
        {
          ul: [
            'Omfattas: tilk.app, apparna Tilk för iPhone, iPad, Apple Watch och Mac samt de tjänster de använder.',
            'Tillåtet: testa med egna konton och egen data, och analysera programmets uppförande och kod för att hitta sårbarheter. Det gäller även om villkoren annars begränsar bakåtkompilering.',
            'Inte tillåtet: att läsa, ändra eller radera andras data, överbelasta tjänsten, använda social manipulation eller fysiska angrepp, eller testa våra leverantörers system.',
            'Kommer du oavsiktligt åt andras uppgifter: avbryt, behåll inget och berätta för oss.',
            'Vi kan inte binda våra leverantörer eller myndigheter genom detta löfte.',
            'Om vi behöver längre tid än 90 dagar hör vi av oss och förklarar varför innan något offentliggörs.',
          ],
        },
      ],
    },
    {
      h: 'Incidenter och rapporteringsskyldighet',
      blocks: [
        { p: 'Vi skiljer mellan en rapporterad sårbarhet, en cybersäkerhetsincident och en personuppgiftsincident. En händelse kan vara flera av dem. Aktivt utnyttjade sårbarheter och allvarliga säkerhetsincidenter anmäler vi enligt EU:s cyberresiliensförordning till behörig myndighet: en tidig varning inom 24 timmar, en anmälan inom 72 timmar och en slutrapport därefter. Personuppgiftsincidenter anmäler vi till Integritetsskyddsmyndigheten inom 72 timmar när vi är personuppgiftsansvariga, och informerar kunden utan onödigt dröjsmål när vi är biträde. Rutinen gäller även helger.' },
      ],
    },
    {
      h: 'Uppdateringar och supportperiod',
      blocks: [
        { p: 'Säkerhetsuppdateringar är alltid gratis. Datorappen kontrollerar automatiskt om det finns en ny version och installerar den när du godkänner. iPhone-, iPad- och Apple Watch-appen uppdateras via App Store.' },
        { p: 'Vi tillhandahåller säkerhetsuppdateringar för varje Tilk-app (iPhone, iPad och Apple Watch samt Mac) under minst fem år från att appen först görs tillgänglig, och så länge appen erbjuds. Femårsperioden är ett krav i EU:s cyberresiliensförordning.' },
        { p: 'Uppdateringarna levereras i den senaste versionen av appen. Äldre versioner underhålls inte var för sig, så du behöver uppdatera för att få dem. Stödda system: macOS 12 eller senare för datorappen, och de iOS-versioner som anges i App Store för mobilappen. Äldre operativsystemversioner som tillverkaren själv slutat stödja kan vi sluta stödja efter förvarning i appen. Tilk för Mac släpptes i december 2026, och dess säkerhetsuppdateringar lämnas därför minst till december 2031. Tar vi bort support i förtid meddelar vi i appen och här. Utan uppdateringar kan ny sårbarhet lämnas oåtgärdad. Vi rekommenderar att du alltid kör senaste versionen.' },
      ],
    },
    {
      h: 'Rättade sårbarheter',
      blocks: [{ p: 'Här publicerar vi säkerhetsmeddelanden och information om åtgärdade sårbarheter: datum, berörda versioner, allvar och rättad version, med tack till den som rapporterade. Inga säkerhetsmeddelanden har publicerats ännu.' }],
    },
    {
      h: 'Hur vi arbetar med säkerhet',
      blocks: [
        { p: 'Vi är inte certifierade enligt ISO 27001, men använder standardens principer som riktlinje. Det som vi kan styrka i dag: mötena krypteras på telefonen innan de skickas till datorn, uppdateringar till datorappen är digitalt signerade och godkända av Apple, tillägget för AI-assistenter är skrivskyddat, vi sparar inte ljud eller text vid diktering, och vi för en förteckning över programvarukomponenter. Företagskunder kan be om mer information på contact@tilk.app.' },
      ],
    },
  ],
}

export const SECURITY_EN: LegalDoc = {
  title: 'Security at Tilk',
  updatedLabel: 'Last updated:',
  updated: LEGAL_UPDATED_EN,
  sections: [
    {
      h: 'Report a vulnerability',
      blocks: [
        { p: 'We take security seriously. If you have found a vulnerability in Tilk, email contact@tilk.app with the subject "Security". Describe what you found, which app and version, and how we can reproduce it. We acknowledge receipt within three working days and then come back with an assessment and an estimated timeline.' },
        { p: 'Machine-readable contact information is available at /.well-known/security.txt.' },
      ],
    },
    {
      h: 'How we handle your report',
      blocks: [
        { p: 'We acknowledge receipt, assess the severity, fix the issue and publish information once users have had time to update. We are happy to coordinate disclosure, normally within 90 days. We take no legal action against anyone who reports in good faith, does not access other people’s data, does not disrupt the service and gives us reasonable time to fix the issue.' },
        { h3: 'What is in scope and what is allowed' },
        {
          ul: [
            'In scope: tilk.app, the Tilk apps for iPhone, iPad, Apple Watch and Mac, and the services they use.',
            'Allowed: testing with your own accounts and data, and analysing the program’s behaviour and code to find vulnerabilities. This applies even where the terms otherwise restrict reverse engineering.',
            'Not allowed: reading, changing or deleting other people’s data, overloading the service, social engineering or physical attacks, or testing our providers’ systems.',
            'If you accidentally access other people’s data: stop, keep nothing and tell us.',
            'We cannot bind our providers or authorities through this promise.',
            'If we need longer than 90 days, we will contact you and explain why before anything is published.',
          ],
        },
      ],
    },
    {
      h: 'Incidents and reporting duties',
      blocks: [
        { p: 'We distinguish between a reported vulnerability, a cybersecurity incident and a personal data incident. One event can be several of them. Actively exploited vulnerabilities and severe security incidents are reported under the EU Cyber Resilience Act to the competent authority: an early warning within 24 hours, a notification within 72 hours and a final report afterwards. Personal data incidents are reported to the Swedish Authority for Privacy Protection within 72 hours when we are the controller, and we inform the customer without undue delay when we are the processor. The routine also applies on weekends.' },
      ],
    },
    {
      h: 'Updates and support period',
      blocks: [
        { p: 'Security updates are always free. The desktop app automatically checks for a new version and installs it when you approve. The iPhone, iPad and Apple Watch app is updated through the App Store.' },
        { p: 'We provide security updates for each Tilk app (iPhone, iPad and Apple Watch, and Mac) for at least five years from the time the app is first made available, and as long as the app is offered. The five-year period is a requirement in the EU Cyber Resilience Act.' },
        { p: 'The updates are delivered in the latest version of the app. Older versions are not maintained separately, so you need to update to get them. Supported systems: macOS 12 or later for the desktop app, and the iOS versions stated in the App Store for the mobile app. We may stop supporting older operating system versions that the manufacturer no longer supports, after notice in the app. Tilk for Mac was released in December 2026, so its security updates are provided at least until December 2031. If we end support early we will say so in the app and here. Without updates, a new vulnerability may be left unfixed. We recommend that you always run the latest version.' },
      ],
    },
    {
      h: 'Fixed vulnerabilities',
      blocks: [{ p: 'Here we publish security notices and information about fixed vulnerabilities: date, affected versions, severity and fixed version, with thanks to the reporter. No security notices have been published yet.' }],
    },
    {
      h: 'How we work with security',
      blocks: [
        { p: 'We are not certified under ISO 27001, but use the principles of the standard as a guideline. What we can substantiate today: meetings are encrypted on the phone before they are sent to the computer, updates to the desktop app are digitally signed and approved by Apple, the extension for AI assistants is read-only, we do not store audio or text from dictation, and we keep a list of software components. Business customers can ask for more information at contact@tilk.app.' },
      ],
    },
  ],
}

export const PRODINFO_SV: LegalDoc = {
  title: 'Produktinformation',
  updatedLabel: 'Senast uppdaterad:',
  updated: LEGAL_UPDATED_SV,
  sections: [
    {
      h: 'Tillverkare',
      blocks: [{ p: 'Soors Ventures AB, org.nr 559558-8772, Snickarvägen 12, 796 30 Älvdalen, https://www.tilk.app, contact@tilk.app.' }],
    },
    {
      h: 'Säkerhetskontakt',
      blocks: [{ p: 'Sårbarheter rapporteras till contact@tilk.app. Läs mer på tilk.app/security.' }],
    },
    {
      h: 'Avsedd användning och säker miljö',
      blocks: [
        { p: 'Tilk är avsett för transkribering och anteckning av möten och för diktering. Använd appen på en enhet du själv kontrollerar, med uppdaterat operativsystem och skärmlås. Tilk-kontot är knutet till din enhet och har inget lösenord, så den som kommer åt din upplåsta enhet kan använda appen. Dela inte QR-koden för datorkopplingen med andra. Spela inte in samtal utan att deltagarna känner till det.' },
        { p: 'Produktens namn och version visas i appen under Inställningar, Om Tilk.' },
        { h3: 'Systemkrav' },
        {
          ul: [
            'Tilk för Mac: macOS 12 eller senare, Apple-chip eller Intel, internetanslutning.',
            'Tilk för iPhone, iPad och Apple Watch: de systemversioner som anges i App Store, internetanslutning för transkribering och sammanfattning.',
            'Behörigheter på Mac: Mikrofon (diktering), Hjälpmedel och Inmatningsövervakning (snabbtangent och inklistring), samt Nyckelring för krypteringsnyckeln.',
          ],
        },
        { h3: 'Risker vid felaktig användning' },
        {
          ul: [
            'Att spela in utan att informera deltagarna kan strida mot lag eller avtal.',
            'Text som en AI-assistent läser skickas vidare till assistentens leverantör. Låt inte assistenten läsa möten med känsliga uppgifter.',
            'Lämnar du en upplåst dator eller telefon obevakad kan andra läsa dina möten.',
            'AI-sammanfattningar kan innehålla fel. Kontrollera dem innan du använder dem.',
          ],
        },
      ],
    },
    {
      h: 'Installera, uppdatera och ta ur bruk',
      blocks: [
        {
          ul: [
            'Installera appen från App Store, eller för datorn från tilk.app/download.',
            'Uppdateringar: mobilappen via App Store; datorappen kontrollerar automatiskt och installerar när du godkänner.',
            'Radera data: radera kontot i appen (Profil, Radera konto) och avsluta prenumerationen separat hos Apple. På datorn finns en knapp för att koppla bort och radera lokal data; ta därefter bort programmet. Säkerhetskopior av enheten (till exempel iCloud eller Time Machine) och filer du exporterat, som PDF, raderar du separat.',
            'Tillägget för AI-assistent på datorn installeras och tas bort i datorappens inställningar. Det kan bara läsa dina möten.',
          ],
        },
      ],
    },
    {
      h: 'Supportperiod',
      blocks: [{ p: 'Säkerhetsuppdateringar tillhandahålls i minst fem år från att appen först görs tillgänglig, och levereras i den senaste versionen. För Tilk för Mac (första utgåvan december 2026) lämnas de minst till december 2031. Se tilk.app/security.' }],
    },
    {
      h: 'EU-försäkran om överensstämmelse och teknisk dokumentation',
      blocks: [{ p: 'EU-försäkran om överensstämmelse och CE-märkning lämnas när kraven i EU:s cyberresiliensförordning börjar gälla för produkten, från den 11 december 2027. Den tekniska dokumentationen hålls tillgänglig för marknadskontrollmyndigheter.' }],
    },
    {
      h: 'Programvaruförteckning',
      blocks: [{ p: 'En förteckning över programvarukomponenter (SBOM) kan lämnas på begäran till contact@tilk.app.' }],
    },
  ],
}

export const PRODINFO_EN: LegalDoc = {
  title: 'Product information',
  updatedLabel: 'Last updated:',
  updated: LEGAL_UPDATED_EN,
  sections: [
    {
      h: 'Manufacturer',
      blocks: [{ p: 'Soors Ventures AB, company no. 559558-8772, Snickarvägen 12, 796 30 Älvdalen, Sweden, https://www.tilk.app, contact@tilk.app.' }],
    },
    {
      h: 'Security contact',
      blocks: [{ p: 'Report vulnerabilities to contact@tilk.app. Read more at tilk.app/en/security.' }],
    },
    {
      h: 'Intended use and secure environment',
      blocks: [
        { p: 'Tilk is intended for transcribing and taking notes of meetings and for dictation. Use the app on a device you control yourself, with an up-to-date operating system and a screen lock. The Tilk account is tied to your device and has no password, so anyone who gets access to your unlocked device can use the app. Do not share the QR code for computer pairing with others. Do not record conversations without the participants knowing.' },
        { p: 'The product name and version are shown in the app under Settings, About Tilk.' },
        { h3: 'System requirements' },
        {
          ul: [
            'Tilk for Mac: macOS 12 or later, Apple silicon or Intel, internet connection.',
            'Tilk for iPhone, iPad and Apple Watch: the system versions stated in the App Store, internet connection for transcription and summaries.',
            'Permissions on Mac: Microphone (dictation), Accessibility and Input Monitoring (shortcut key and pasting), and Keychain for the encryption key.',
          ],
        },
        { h3: 'Risks with incorrect use' },
        {
          ul: [
            'Recording without informing the participants may breach law or contract.',
            'Text that an AI assistant reads is passed on to the assistant’s provider. Do not let the assistant read meetings with sensitive information.',
            'If you leave an unlocked computer or phone unattended, others can read your meetings.',
            'AI summaries may contain errors. Check them before you use them.',
          ],
        },
      ],
    },
    {
      h: 'Install, update and decommission',
      blocks: [
        {
          ul: [
            'Install the app from the App Store, or for the computer from tilk.app/en/download.',
            'Updates: the mobile app via the App Store; the desktop app checks automatically and installs when you approve.',
            'Delete data: delete the account in the app (Profile, Delete account) and end the subscription separately with Apple. On the computer there is a button to disconnect and delete local data; then remove the program. Backups of the device (for example iCloud or Time Machine) and files you have exported, such as PDFs, are deleted separately.',
            'The extension for an AI assistant on your computer is installed and removed in the desktop app settings. It can only read your meetings.',
          ],
        },
      ],
    },
    {
      h: 'Support period',
      blocks: [{ p: 'Security updates are provided for at least five years from the time the app is first made available, and are delivered in the latest version. For Tilk for Mac (first released December 2026) they are provided at least until December 2031. See tilk.app/en/security.' }],
    },
    {
      h: 'EU declaration of conformity and technical documentation',
      blocks: [{ p: 'The EU declaration of conformity and CE marking will be provided when the requirements of the EU Cyber Resilience Act start to apply to the product, from 11 December 2027. The technical documentation is kept available for market surveillance authorities.' }],
    },
    {
      h: 'Software bill of materials',
      blocks: [{ p: 'A list of software components (SBOM) can be provided on request to contact@tilk.app.' }],
    },
  ],
}

/* ───────────────────────── Cookiepolicy / Cookie policy ───────────────────────── */

export const COOKIES_SV: LegalDoc = {
  title: 'Cookiepolicy för tilk.app',
  updatedLabel: 'Senast uppdaterad:',
  updated: LEGAL_UPDATED_SV,
  sections: [
    {
      h: 'Vad är cookies?',
      blocks: [
        { p: 'Cookies är små textfiler som lagras på din enhet när du besöker en webbplats. Vi använder också liknande lagringstekniker i webbläsaren. Här redovisar vi allt som webbplatsen tilk.app lagrar. Appen Tilk och datorappen använder inga cookies.' },
      ],
    },
    {
      h: 'Vad vi använder',
      blocks: [
        {
          table: {
            head: ['Namn', 'Leverantör', 'Syfte', 'Typ', 'Lagringstid'],
            rows: [
              ['tilk_cookie_consent (lagring i webbläsaren)', 'Tilk', 'Kommer ihåg ditt val i cookie-rutan', 'Nödvändig', 'Tills du ändrar valet eller rensar webbläsarens data'],
              ['_ga', 'Google (Google Analytics)', 'Skiljer besökare åt i besöksstatistiken', 'Analys, kräver samtycke', '2 år enligt Googles dokumentation'],
              ['_ga_E9TS1S6Q1E', 'Google (Google Analytics)', 'Håller reda på ett besök i statistiken', 'Analys, kräver samtycke', '2 år enligt Googles dokumentation'],
            ],
          },
        },
        { p: 'Vi använder inga cookies för reklam eller för att följa dig mellan webbplatser.' },
      ],
    },
    {
      h: 'Före ditt val',
      blocks: [
        { p: 'Så länge du inte har accepterat analys laddas ingen analystjänst från Google, inga analysanrop skickas och inga analyscookies lagras. Det enda som lagras är ditt eget val.' },
      ],
    },
    {
      h: 'Ditt val och hur du ändrar det',
      blocks: [
        { p: 'I cookie-rutan kan du välja "Acceptera alla" eller "Endast nödvändiga". Båda alternativen är lika lätta att välja. Du kan ändra ditt val när som helst via "Cookie-inställningar" längst ned på varje sida. Väljer du bort analys tas analyscookies bort från din enhet.' },
      ],
    },
    {
      h: 'Överföring utanför EU/EES',
      blocks: [
        { p: 'Google kan behandla uppgifter om ditt besök utanför EU/EES. Det sker bara om du accepterat analys, och med lagligt skydd, till exempel EU-kommissionens standardavtalsklausuler eller ett beslut om adekvat skyddsnivå. Rättslig grund är ditt samtycke (art. 6.1 a), som du kan ta tillbaka när som helst.' },
      ],
    },
    {
      h: 'Kontakt',
      blocks: [{ p: 'Soors Ventures AB, org.nr 559558-8772, contact@tilk.app. Mer om hur vi behandlar personuppgifter finns i integritetspolicyn på tilk.app/privacy.' }],
    },
  ],
}

export const COOKIES_EN: LegalDoc = {
  title: 'Cookie policy for tilk.app',
  updatedLabel: 'Last updated:',
  updated: LEGAL_UPDATED_EN,
  sections: [
    {
      h: 'What are cookies?',
      blocks: [
        { p: 'Cookies are small text files stored on your device when you visit a website. We also use similar storage techniques in the browser. Here we list everything that the website tilk.app stores. The Tilk app and the desktop app use no cookies.' },
      ],
    },
    {
      h: 'What we use',
      blocks: [
        {
          table: {
            head: ['Name', 'Provider', 'Purpose', 'Type', 'Duration'],
            rows: [
              ['tilk_cookie_consent (browser storage)', 'Tilk', 'Remembers your choice in the cookie banner', 'Necessary', 'Until you change the choice or clear the browser’s data'],
              ['_ga', 'Google (Google Analytics)', 'Tells visitors apart in the visitor statistics', 'Analytics, requires consent', '2 years according to Google’s documentation'],
              ['_ga_E9TS1S6Q1E', 'Google (Google Analytics)', 'Keeps track of a visit in the statistics', 'Analytics, requires consent', '2 years according to Google’s documentation'],
            ],
          },
        },
        { p: 'We use no cookies for advertising or to follow you between websites.' },
      ],
    },
    {
      h: 'Before you choose',
      blocks: [
        { p: 'As long as you have not accepted analytics, no analytics service is loaded from Google, no analytics requests are sent and no analytics cookies are stored. The only thing stored is your own choice.' },
      ],
    },
    {
      h: 'Your choice and how to change it',
      blocks: [
        { p: 'In the cookie banner you can choose "Accept all" or "Necessary only". Both options are equally easy to choose. You can change your choice at any time via "Cookie settings" at the bottom of every page. If you opt out of analytics, analytics cookies are removed from your device.' },
      ],
    },
    {
      h: 'Transfers outside the EU/EEA',
      blocks: [
        { p: 'Google may process information about your visit outside the EU/EEA. This happens only if you have accepted analytics, and with lawful safeguards, such as the European Commission’s standard contractual clauses or an adequacy decision. The legal basis is your consent (Art. 6(1)(a)), which you can withdraw at any time.' },
      ],
    },
    {
      h: 'Contact',
      blocks: [{ p: 'Soors Ventures AB, company no. 559558-8772, contact@tilk.app. More about how we process personal data is in the privacy policy at tilk.app/en/privacy.' }],
    },
  ],
}

/* ───────────── Information för mötesdeltagare / Information for meeting participants ───────────── */

export const PARTICIPANTS_SV: LegalDoc = {
  title: 'Information till dig som deltar i ett möte där Tilk används',
  updatedLabel: 'Senast uppdaterad:',
  updated: LEGAL_UPDATED_SV,
  sections: [
    {
      h: 'Vad är Tilk?',
      blocks: [
        { p: 'Tilk är en tjänst som spelar in möten, skriver ut dem som text och sammanfattar dem med AI. Den som använder Tilk i ditt möte har valt att göra det. Tilk tillhandahålls av Soors Ventures AB.' },
      ],
    },
    {
      h: 'Vad händer med det som sägs?',
      blocks: [
        {
          ul: [
            'Ljudet skickas krypterat till en svensk leverantör som omvandlar det till text. Texten sammanfattas av en AI-tjänst som också finns i Sverige.',
            'Inspelningen, texten och sammanfattningen sparas på den enhet som tillhör den som spelar in. Vi har ingen egen kopia, med ett undantag: om en mötesbot har spelat in ett digitalt möte (Enterprise) ligger resultatet hos oss tills användaren raderar det.',
            'Innehållet används inte för att träna AI-modeller.',
            'Röst och innehåll används inte för att identifiera eller bedöma dig.',
          ],
        },
        { p: 'Om Tilk deltar i ett digitalt möte med en mötesbot visas boten normalt som en deltagare i mötet.' },
      ],
    },
    {
      h: 'Vem ansvarar för uppgifterna?',
      blocks: [
        { p: 'Den som spelar in, eller dennes organisation, bestämmer varför mötet spelas in och vad som sker med innehållet. De ansvarar för att du får information och att de har rätt att spela in. Vi behandlar uppgifterna som personuppgiftsbiträde, på deras uppdrag.' },
      ],
    },
    {
      h: 'Dina rättigheter',
      blocks: [
        { p: 'Du har rätt att få veta vad som har spelats in om dig, att få uppgifterna rättade eller raderade och att invända mot behandlingen, enligt dataskyddsreglerna (GDPR). Du kan be att inspelningen pausas eller avslutas under mötet. Vänd dig i första hand till den som spelade in. Du kan också skriva till oss på contact@tilk.app, även om du inte har något Tilk-konto, så hjälper vi dig att nå rätt part. Du har rätt att klaga till Integritetsskyddsmyndigheten (IMY), imy.se.' },
      ],
    },
    {
      h: 'Text att visa eller läsa upp före mötet',
      blocks: [
        { p: 'Du som använder Tilk kan visa eller läsa upp den här texten när mötet börjar:' },
        { p: '"Det här mötet spelas in och skrivs ut med hjälp av Tilk, en AI-tjänst. Utskriften och en AI-sammanfattning används som mötesanteckningar av [ditt namn eller din organisation]. Säg till om du inte vill bli inspelad, så pausar vi. Frågor om dina uppgifter kan du ställa till [din kontakt]. Mer information finns på tilk.app/participants."' },
      ],
    },
  ],
}

export const PARTICIPANTS_EN: LegalDoc = {
  title: 'Information for you who take part in a meeting where Tilk is used',
  updatedLabel: 'Last updated:',
  updated: LEGAL_UPDATED_EN,
  sections: [
    {
      h: 'What is Tilk?',
      blocks: [
        { p: 'Tilk is a service that records meetings, transcribes them into text and summarises them with AI. The person who uses Tilk in your meeting has chosen to do so. Tilk is provided by Soors Ventures AB.' },
      ],
    },
    {
      h: 'What happens to what is said?',
      blocks: [
        {
          ul: [
            'The audio is sent encrypted to a Swedish provider that turns it into text. The text is summarised by an AI service that is also in Sweden.',
            'The recording, the text and the summary are stored on the device that belongs to the person recording. We have no copy of our own, with one exception: if a meeting bot has recorded a digital meeting (Enterprise), the result is kept with us until the user deletes it.',
            'The content is not used to train AI models.',
            'Voice and content are not used to identify or assess you.',
          ],
        },
        { p: 'If Tilk joins a digital meeting with a meeting bot, the bot normally appears as a participant in the meeting.' },
      ],
    },
    {
      h: 'Who is responsible for the data?',
      blocks: [
        { p: 'The person recording, or their organisation, decides why the meeting is recorded and what happens to the content. They are responsible for informing you and for having the right to record. We process the data as a processor, on their instructions.' },
      ],
    },
    {
      h: 'Your rights',
      blocks: [
        { p: 'You have the right to know what has been recorded about you, to have the data corrected or deleted and to object to the processing, under the data protection rules (GDPR). You can ask for the recording to be paused or ended during the meeting. Turn first to the person who recorded. You can also write to us at contact@tilk.app, even if you have no Tilk account, and we will help you reach the right party. You have the right to lodge a complaint with the Swedish Authority for Privacy Protection (IMY), imy.se.' },
      ],
    },
    {
      h: 'Text to show or read out before the meeting',
      blocks: [
        { p: 'If you use Tilk, you can show or read out this text when the meeting starts:' },
        { p: '"This meeting is being recorded and transcribed with the help of Tilk, an AI service. The transcript and an AI summary are used as meeting notes by [your name or organisation]. Tell us if you do not want to be recorded and we will pause. You can direct questions about your data to [your contact]. More information is at tilk.app/en/participants."' },
      ],
    },
  ],
}
