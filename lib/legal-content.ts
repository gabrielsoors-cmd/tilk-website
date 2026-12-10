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

export const LEGAL_UPDATED_SV = '7 december 2026'
export const LEGAL_UPDATED_EN = '7 December 2026'

/* ───────────────────────── Integritetspolicy (sv) ───────────────────────── */

export const PRIVACY_SV: LegalDoc = {
  title: 'Integritetspolicy för Tilk',
  updatedLabel: 'Senast uppdaterad:',
  updated: LEGAL_UPDATED_SV,
  sections: [
    {
      h: '1. Vilka vi är',
      blocks: [
        { p: 'Personuppgiftsansvarig är Soors Ventures AB, org.nr 559558-8772, Snickarvägen 12, 796 30 Älvdalen. Kontakt: contact@tilk.app.' },
        { p: 'Policyn gäller appen Tilk (iPhone, iPad, Apple Watch och tangentbordet Diktera), Tilks datorapp och webbplatsen tilk.app.' },
      ],
    },
    {
      h: '2. Kort sammanfattning',
      blocks: [
        {
          ul: [
            'Dina inspelningar, utskrifter och sammanfattningar sparas på din egen enhet. Vi har ingen kopia av dem på våra servrar, med tre undantag som beskrivs nedan: tillfällig behandling när du ber appen transkribera, diktera eller sammanfatta, och den krypterade brevlådan om du kopplar en dator.',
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
              ['Ljud, utskrifter och sammanfattningar du skapar i appen', 'Leverera tjänsten: omvandla tal till text, sammanfatta, visa och exportera', 'Avtal (art. 6.1 b)'],
              ['Ljud och text vid diktering på datorn', 'Omvandla det du säger till städad text som skrivs in där markören står', 'Avtal'],
              ['Konto- och planuppgifter (kontoidentifierare, vald plan, organisationstillhörighet om du har en, använda minuter, datum för senaste aktivitet)', 'Ge dig rätt plan och gränser, validera köp, förhindra missbruk', 'Avtal; berättigat intresse (art. 6.1 f)'],
              ['Köpinformation från Apple (prenumerationsstatus)', 'Låsa upp betalda funktioner', 'Avtal'],
              ['Teknisk information (appversion, enhetstyp, felmeddelanden, tekniska driftloggar) och en hashad IP-adress när en datorkoppling startas', 'Drift, säkerhet, felsökning och skydd mot missbruk', 'Berättigat intresse'],
              ['Användningsräknare vid diktering (antal och tid, inte innehållet)', 'Hålla gränser i din plan och skydda mot missbruk', 'Avtal; berättigat intresse'],
              ['E-postadress och namn om du själv anger dem, eller om du ingår i en företagsorganisation som får e-post från oss (t.ex. inbjudan)', 'Support och organisationsadministration', 'Avtal; berättigat intresse'],
              ['Mikrofonåtkomst (telefon och dator)', 'Spela in och diktera', 'Ditt samtycke via behörighet i operativsystemet; du kan när som helst stänga av den'],
              ['Besöksstatistik på webbplatsen, om du tillåter den i cookie-rutan', 'Förstå hur webbplatsen används och förbättra den', 'Samtycke (art. 6.1 a)'],
            ],
          },
        },
        { p: 'Du behöver inte ange namn eller e-postadress för att använda grundfunktionerna.' },
      ],
    },
    {
      h: '4. Hur dina inspelningar och texter behandlas',
      blocks: [
        { h3: 'Transkribering' },
        { p: 'När du transkriberar skickas ljudet krypterat till en leverantör som behandlar det för vår räkning. Ljud transkriberas hos en svensk leverantör i Sverige. Ljudet används bara för att skapa texten och lagras inte av oss.' },
        { h3: 'Diktering på datorn' },
        { p: 'När du håller in dikteringstangenten spelas ljudet in från datorns mikrofon och skickas krypterat via vår server till leverantören för utskrift och städning (borttagning av tvekljud som "eh" och "öh", siffror och skiljetecken). Ljud och text sparas inte hos oss, bara räknare för tid och antal. Texten skrivs sedan in i det program där markören står. Om utskriften misslyckas sparas ljudet krypterat på din dator så att du kan försöka igen.' },
        { p: 'Historiken över dina senaste diktat ligger krypterad på din dator och du kan radera den när som helst. Minnet som lär sig hur du pratar och skriver (ord du rättat) skapas av dina egna rättelser, ligger bara på din dator och skickas inte till oss. Den ordlista du själv lagt in skickas däremot med som stavningshjälp vid utskrift. Du kan glömma enskilda ord eller allt.' },
        { p: 'För att kunna lyssna efter din tangent och skriva in texten ber datorn dig tillåta Mikrofon, Hjälpmedel och, för en egen tangent som fn, Inmatningsövervakning. Tilk läser inte vad du skriver i andra program och registrerar inte andra tangenttryck än den dikteringstangent du själv valt.' },
        { h3: 'Sammanfattning och AI-chatt' },
        { p: 'Den text du ber appen sammanfatta, eller frågar om, skickas via vår server till en AI-leverantör i Sverige som behandlar den för vår räkning och returnerar svaret. Vi sparar inte texten efter att svaret har skickats. Innehållet används inte för att träna modeller.' },
        { h3: 'Digitala möten' },
        { p: 'Om du låter Tilk delta i ett digitalt möte (t.ex. Zoom, Teams eller Meet) går en mötesbot med. Ljud och text hanteras tillfälligt av en leverantör inom EU och raderas hos leverantören direkt efter att vi hämtat dem. Du ansvarar för att informera övriga deltagare om att mötet spelas in och för att du har rätt att göra det.' },
        { h3: 'Koppling till din dator' },
        { p: 'Om du kopplar en dator skickas dina möten från telefonen till datorn via en krypterad brevlåda på vår server. Innehållet krypteras på din enhet med nycklar som bara din telefon och din dator har, så vi kan inte läsa det. Brevlådan raderas automatiskt efter högst 30 dagar och när du tar bort kopplingen. På datorn lagras mötena krypterat.' },
        { p: 'Du bestämmer vilka möten som skickas till datorn och kan ta bort dem. Du kan koppla bort datorn och radera alla möten, all dikteringshistorik och allt minne på den.' },
        { h3: 'Koppling till AI-assistent på datorn (valfritt)' },
        { p: 'Om du själv väljer att lägga till Tilk i en AI-assistent på din dator (till exempel Claude Desktop) kan assistenten söka och läsa dina möten. Det sker bara lokalt på din dator och bara som läsning: assistenten kan inte ändra eller radera något. Det assistenten läser skickas vidare till assistentens leverantör när du ställer frågor, enligt den leverantörens villkor och integritetspolicy, inte våra. Funktionen är avstängd tills du själv slår på den, och för företagsorganisationer är den avstängd som standard.' },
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
            'leverantör av databas och användarhantering (molntjänst inom EU),',
            'leverantör av digitala möten (mötesbot, inom EU),',
            'leverantör av e-postutskick (endast för organisationskunder),',
            'leverantör av webbhotell, domänhantering och filhosting för vår webbplats och våra nedladdningar,',
            'leverantör av webbanalys (endast om du tillåter det i cookie-rutan),',
            'Apple (App Store, köp och aviseringar), som är självständigt personuppgiftsansvarig för sin del.',
          ],
        },
        { p: 'Leverantörerna behåller tekniska loggar kort tid. Detaljer och en fullständig lista över underbiträden lämnas på begäran till contact@tilk.app. Vi kan också lämna ut uppgifter om lagen kräver det.' },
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
              ['Konto- och planuppgifter', 'Så länge kontot finns; raderas när du raderar kontot'],
              ['Gratiskonton utan organisation eller betalande plan som varit inaktiva i 90 dagar', 'Raderas automatiskt; avisering på telefonen 15 dagar innan'],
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
        { p: 'Du kan radera kontot i appen (Profil, sedan Radera konto). Då raderas dina konto-, plan- och användningsuppgifter hos oss. Innehåll som ligger på din enhet raderar du själv genom att ta bort möten eller appen. På datorn finns en knapp för att koppla bort och radera lokal data. För konton som tillhör en företagsorganisation avgör organisationens administratör.' },
      ],
    },
    {
      h: '9. Dina rättigheter',
      blocks: [
        { p: 'Enligt GDPR har du rätt till tillgång, rättelse, radering, begränsning, invändning och dataportabilitet. Eftersom innehållet ligger på din enhet kan du själv exportera och radera det. För övriga frågor, kontakta contact@tilk.app. Du har rätt att klaga till Integritetsskyddsmyndigheten (IMY), imy.se.' },
      ],
    },
    {
      h: '10. Cookies på webbplatsen',
      blocks: [
        { p: 'Tills du väljer annat lagras inga analyscookies på din enhet. Om du väljer "Acceptera alla" i cookie-rutan används besöksstatistik. Du kan ändra ditt val när som helst via "Cookie-inställningar" längst ned på sidan.' },
      ],
    },
    {
      h: '11. Säkerhet',
      blocks: [
        { p: 'Vi skyddar uppgifter med kryptering vid överföring, åtkomstkontroll, minimerad lagring och begränsade behörigheter. Datorkopplingen använder kryptering från ände till ände. Programuppdateringar till datorappen är digitalt signerade. Vi arbetar efter principerna i ISO 27001, men är inte certifierade. Hittar du ett säkerhetsproblem, läs om hur du rapporterar det på tilk.app/security eller skriv till contact@tilk.app.' },
      ],
    },
    {
      h: '12. Barn',
      blocks: [
        { p: 'Tilk riktar sig inte till barn under 13 år, och vi samlar inte medvetet in uppgifter från dem. Kontakta oss om du tror att ett barn lämnat uppgifter.' },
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
        { p: 'The data controller is Soors Ventures AB, company no. 559558-8772, Snickarvägen 12, 796 30 Älvdalen, Sweden. Contact: contact@tilk.app.' },
        { p: 'This policy covers the Tilk app (iPhone, iPad, Apple Watch and the Diktera keyboard), the Tilk desktop app and the website tilk.app.' },
      ],
    },
    {
      h: '2. Summary',
      blocks: [
        {
          ul: [
            'Your recordings, transcripts and summaries are stored on your own device. We do not keep a copy on our servers, with three exceptions described below: temporary processing when you ask the app to transcribe, dictate or summarise, and the encrypted mailbox if you pair a computer.',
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
              ['Audio, transcripts and summaries you create in the app', 'Provide the service: turn speech into text, summarise, display and export', 'Contract (Art. 6(1)(b))'],
              ['Audio and text when dictating on the computer', 'Turn what you say into clean text written where the cursor is', 'Contract'],
              ['Account and plan data (account identifier, chosen plan, organisation membership if any, minutes used, date of last activity)', 'Give you the right plan and limits, validate purchases, prevent abuse', 'Contract; legitimate interest (Art. 6(1)(f))'],
              ['Purchase information from Apple (subscription status)', 'Unlock paid features', 'Contract'],
              ['Technical information (app version, device type, error messages, technical operating logs) and a hashed IP address when a computer pairing starts', 'Operation, security, troubleshooting and abuse protection', 'Legitimate interest'],
              ['Usage counters for dictation (number and duration, not the content)', 'Enforce plan limits and protect against abuse', 'Contract; legitimate interest'],
              ['Email address and name if you provide them, or if you belong to a company organisation that receives email from us (for example an invitation)', 'Support and organisation administration', 'Contract; legitimate interest'],
              ['Microphone access (phone and computer)', 'Record and dictate', 'Your consent via the operating system permission; you can turn it off at any time'],
              ['Visitor statistics on the website, if you allow them in the cookie banner', 'Understand how the website is used and improve it', 'Consent (Art. 6(1)(a))'],
            ],
          },
        },
        { p: 'You do not need to provide a name or email address to use the basic features.' },
      ],
    },
    {
      h: '4. How your recordings and texts are processed',
      blocks: [
        { h3: 'Transcription' },
        { p: 'When you transcribe, the audio is sent encrypted to a provider that processes it on our behalf. Audio is transcribed by a Swedish provider in Sweden. The audio is used only to create the text and is not stored by us.' },
        { h3: 'Dictation on the computer' },
        { p: 'While you hold the dictation key, audio is recorded from the computer microphone and sent encrypted through our server to the provider for transcription and clean-up (removing filler sounds such as "um" and "uh", numbers and punctuation). Audio and text are not stored by us, only counters for time and number. The text is then inserted into the app where the cursor is. If transcription fails, the audio is kept encrypted on your computer so you can try again.' },
        { p: 'The history of your latest dictations is stored encrypted on your computer and you can delete it at any time. The memory that learns how you speak and write (words you corrected) is created from your own corrections, stays only on your computer and is not sent to us. The word list you add yourself is however sent along as a spelling aid when transcribing. You can forget single words or everything.' },
        { p: 'To listen for your key and insert the text, the computer asks you to allow Microphone, Accessibility and, for a custom key such as fn, Input Monitoring. Tilk does not read what you type in other apps and does not register any keystrokes other than the dictation key you chose yourself.' },
        { h3: 'Summaries and AI chat' },
        { p: 'The text you ask the app to summarise, or ask about, is sent through our server to an AI provider in Sweden that processes it on our behalf and returns the answer. We do not store the text after the answer has been sent. The content is not used to train models.' },
        { h3: 'Digital meetings' },
        { p: 'If you let Tilk join a digital meeting (for example Zoom, Teams or Meet), a meeting bot joins. Audio and text are handled temporarily by a provider within the EU and are deleted at the provider right after we have fetched them. You are responsible for informing the other participants that the meeting is recorded and for having the right to do so.' },
        { h3: 'Pairing with your computer' },
        { p: 'If you pair a computer, your meetings are sent from the phone to the computer through an encrypted mailbox on our server. The content is encrypted on your device with keys that only your phone and your computer have, so we cannot read it. The mailbox is deleted automatically after at most 30 days and when you remove the pairing. On the computer, meetings are stored encrypted.' },
        { p: 'You decide which meetings are sent to the computer and can remove them. You can disconnect the computer and delete all meetings, all dictation history and all memory on it.' },
        { h3: 'Connecting an AI assistant on your computer (optional)' },
        { p: 'If you choose to add Tilk to an AI assistant on your computer (for example Claude Desktop), the assistant can search and read your meetings. This happens only locally on your computer and read-only: the assistant cannot change or delete anything. What the assistant reads is passed on to the assistant provider when you ask questions, under that provider’s terms and privacy policy, not ours. The feature is off until you turn it on yourself, and for company organisations it is off by default.' },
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
            'provider of database and user management (cloud service within the EU),',
            'provider of digital meetings (meeting bot, within the EU),',
            'provider of email delivery (only for organisation customers),',
            'provider of web hosting, domain management and file hosting for our website and downloads,',
            'provider of web analytics (only if you allow it in the cookie banner),',
            'Apple (App Store, purchases and notifications), which is an independent controller for its part.',
          ],
        },
        { p: 'Providers keep technical logs for a short time. Details and a full list of sub-processors are provided on request to contact@tilk.app. We may also disclose data if required by law.' },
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
              ['Account and plan data', 'As long as the account exists; deleted when you delete the account'],
              ['Free accounts without an organisation or paid plan that have been inactive for 90 days', 'Deleted automatically; notification on the phone 15 days before'],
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
        { p: 'You can delete your account in the app (Profile, then Delete account). Your account, plan and usage data are then deleted at our side. Content on your device is deleted by you by removing meetings or the app. The desktop app has a button to disconnect and delete local data. For accounts belonging to a company organisation, the organisation’s administrator decides.' },
      ],
    },
    {
      h: '9. Your rights',
      blocks: [
        { p: 'Under the GDPR you have the right of access, rectification, erasure, restriction, objection and data portability. Because the content is on your device, you can export and delete it yourself. For other questions, contact contact@tilk.app. You have the right to lodge a complaint with the Swedish Authority for Privacy Protection (IMY), imy.se.' },
      ],
    },
    {
      h: '10. Cookies on the website',
      blocks: [
        { p: 'No analytics cookies are stored on your device until you choose otherwise. If you choose "Accept all" in the cookie banner, visitor statistics are used. You can change your choice at any time via "Cookie settings" at the bottom of the page.' },
      ],
    },
    {
      h: '11. Security',
      blocks: [
        { p: 'We protect data with encryption in transit, access control, minimised storage and limited permissions. The computer pairing uses end-to-end encryption. Software updates for the desktop app are digitally signed. We follow the principles of ISO 27001 but are not certified. If you find a security problem, read how to report it at tilk.app/security or write to contact@tilk.app.' },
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
        { p: 'Dessa användarvillkor ("Villkor") reglerar din användning av Tilk ("Tjänsten"), som tillhandahålls av Soors Ventures AB, org.nr 559558-8772 ("vi", "oss", "vår"). Genom att använda Tilk godkänner du Villkoren. Hur vi behandlar personuppgifter står i vår integritetspolicy.' },
        { p: 'Om din organisation har ett särskilt avtal med oss gäller det avtalet före dessa Villkor där de skiljer sig åt.' },
      ],
    },
    {
      h: '2. Vad är Tilk?',
      blocks: [
        { p: 'Tilk hjälper dig att göra anteckningar av möten och tal. Tjänsten omfattar:' },
        {
          ul: [
            'appen Tilk för iPhone, iPad och Apple Watch, inklusive tangentbordet Diktera,',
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
        { p: 'Du måste vara minst 13 år för att använda Tilk. Om du är under 18 år behöver du ha tillstånd från vårdnadshavare.' },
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
            'Du kan avbryta när som helst i dina App Store-inställningar. Återbetalningar hanteras av Apple enligt deras regler.',
            'Enterprise faktureras enligt avtal med organisationen.',
          ],
        },
        { h3: '4.3 Användningsgränser' },
        { p: 'Minuter räknas per kalendermånad. När din gräns är nådd kan nya inspelningar och dikteringar blockeras tills nästa månad eller tills du byter plan.' },
      ],
    },
    {
      h: '5. Tilk för dator',
      blocks: [
        { p: 'Tilk för dator förutsätter ett Tilk-konto med giltig plan och att datorn kopplas till Tilk på din telefon. Vi ger dig en icke-exklusiv, icke-överlåtbar rätt att installera och använda programmet för eget bruk eller i din verksamhet så länge du har ett konto. Du får inte kopiera, sälja vidare, ändra eller bakåtkompilera programmet (utom där lagen ger dig rätt till det), kringgå gränser eller åtkomstkontroller, eller använda programmet för olaglig verksamhet.' },
        { p: 'Programmet kan hämta och installera uppdateringar, bland annat säkerhetsuppdateringar, och funktioner kan ändras eller tas bort. Delar av programmet omfattas av egna licenser för öppen källkod, som du hittar i programmet under Inställningar, Om Tilk.' },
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
            'Kopiera eller bakåtkompilera appen (utom där lagen tillåter det).',
          ],
        },
      ],
    },
    {
      h: '7. Ditt ansvar för inspelningar',
      blocks: [
        { p: 'Du ansvarar för innehållet i dina inspelningar, för att du har rätt att spela in och transkribera, och för att följa sekretessregler, avtal och arbetsplatsens regler. I Sverige är det i regel tillåtet att spela in ett samtal du själv deltar i, men personuppgiftsreglerna, sekretess eller avtal kan kräva att du informerar deltagarna eller har deras samtycke. Informera därför alltid deltagarna. När Tilk deltar i ett digitalt möte med en mötesbot ansvarar du för att alla deltagare känner till det.' },
        { p: 'Vi tar inget ansvar för hur du använder Tjänsten utöver vad lagen kräver.' },
      ],
    },
    {
      h: '8. Immateriella rättigheter',
      blocks: [
        { p: 'Du äger dina inspelningar, utskrifter och sammanfattningar. Vi äger Tilk-appen, koden, varumärket och designen. Du får använda Tilk enligt dessa Villkor.' },
      ],
    },
    {
      h: '9. AI-genererat innehåll',
      blocks: [
        { p: 'Utskrifter och sammanfattningar skapas automatiskt och kan innehålla fel, missförstånd eller sakna delar. Kontrollera viktiga uppgifter, till exempel namn, siffror, beslut och datum, innan du litar på dem. Vi garanterar inte att utskrifter är helt korrekta, att sammanfattningar är kompletta eller att Tjänsten fungerar utan avbrott.' },
      ],
    },
    {
      h: '10. Ansvarsbegränsning',
      blocks: [
        { p: 'Tjänsten tillhandahålls i befintligt skick. I den utsträckning lagen tillåter ansvarar vi inte för förlorade data, felaktiga utskrifter, missade inspelningar, indirekta skador eller förlorad vinst, eller för tjänster och fel hos tredje part som du själv valt att koppla till Tilk.' },
        { p: 'Vårt sammanlagda ansvar är begränsat till vad du betalat för Tilk de senaste tolv månaderna. Begränsningen gäller inte vid uppsåt eller grov vårdslöshet, och dina rättigheter som konsument enligt tvingande lag påverkas inte.' },
        { p: 'Eftersom dina inspelningar ligger på din enhet ansvarar du för att ta säkerhetskopior av sådant du vill behålla.' },
      ],
    },
    {
      h: '11. Avsluta och radera',
      blocks: [
        { h3: '11.1 Du kan avsluta' },
        {
          ul: [
            'Avsluta prenumerationen i App Store-inställningarna.',
            'Radera ditt konto i appen (Profil, sedan Radera konto). Då raderas dina konto-, plan- och användningsuppgifter hos oss.',
            'Koppla bort datorn i Tilk för dator och radera lokal data, och ta därefter bort programmet.',
            'Sluta använda Tjänsten.',
          ],
        },
        { p: 'Innehåll som ligger på dina enheter finns kvar tills du själv raderar det.' },
        { h3: '11.2 Vi kan avsluta' },
        {
          ul: [
            'Vi kan stänga av eller radera konton som bryter mot Villkoren.',
            'Gratiskonton utan organisation eller betalande plan som varit inaktiva i 90 dagar raderas automatiskt, efter en avisering 15 dagar innan.',
            'Vi kan avsluta Tjänsten helt med 30 dagars varsel.',
          ],
        },
      ],
    },
    {
      h: '12. Ändringar i Villkoren',
      blocks: [
        { p: 'Vi kan uppdatera Villkoren. Vid väsentliga ändringar meddelar vi dig i appen eller på webbplatsen. Fortsätter du använda Tilk efter ändringen godkänner du de nya Villkoren. Godkänner du inte ändringen kan du avsluta kontot.' },
      ],
    },
    {
      h: '13. Lagval och tvister',
      blocks: [
        { p: 'Svensk lag gäller. Tvister prövas av svensk domstol, om inte tvingande konsumentlagstiftning föreskriver annat. Som konsument kan du även vända dig till Allmänna reklamationsnämnden (ARN).' },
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
        { p: 'These terms of service ("Terms") govern your use of Tilk (the "Service"), provided by Soors Ventures AB, company no. 559558-8772 ("we", "us", "our"). By using Tilk you accept the Terms. How we process personal data is described in our privacy policy.' },
        { p: 'If your organisation has a separate agreement with us, that agreement takes precedence over these Terms where they differ.' },
      ],
    },
    {
      h: '2. What is Tilk?',
      blocks: [
        { p: 'Tilk helps you take notes from meetings and speech. The Service includes:' },
        {
          ul: [
            'the Tilk app for iPhone, iPad and Apple Watch, including the Diktera keyboard,',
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
        { p: 'You must be at least 13 years old to use Tilk. If you are under 18 you need permission from a parent or guardian.' },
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
            'You can cancel at any time in your App Store settings. Refunds are handled by Apple under its rules.',
            'Enterprise is invoiced under an agreement with the organisation.',
          ],
        },
        { h3: '4.3 Usage limits' },
        { p: 'Minutes are counted per calendar month. When your limit is reached, new recordings and dictations may be blocked until next month or until you change plan.' },
      ],
    },
    {
      h: '5. Tilk for desktop',
      blocks: [
        { p: 'Tilk for desktop requires a Tilk account with a valid plan and that the computer is paired with Tilk on your phone. We grant you a non-exclusive, non-transferable right to install and use the program for your own use or in your business for as long as you have an account. You may not copy, resell, modify or reverse-engineer the program (except where the law gives you the right), circumvent limits or access controls, or use the program for unlawful activity.' },
        { p: 'The program may download and install updates, including security updates, and features may change or be removed. Parts of the program are covered by their own open source licences, which you find in the program under Settings, About Tilk.' },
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
            'Copy or reverse-engineer the app (except where the law permits).',
          ],
        },
      ],
    },
    {
      h: '7. Your responsibility for recordings',
      blocks: [
        { p: 'You are responsible for the content of your recordings, for having the right to record and transcribe, and for following confidentiality rules, agreements and workplace rules. In Sweden it is generally permitted to record a conversation you take part in yourself, but data protection rules, confidentiality or agreements may require you to inform the participants or obtain their consent. Always inform the participants. When Tilk joins a digital meeting with a meeting bot, you are responsible for making sure all participants know.' },
        { p: 'We accept no responsibility for how you use the Service beyond what the law requires.' },
      ],
    },
    {
      h: '8. Intellectual property',
      blocks: [
        { p: 'You own your recordings, transcripts and summaries. We own the Tilk app, the code, the brand and the design. You may use Tilk in accordance with these Terms.' },
      ],
    },
    {
      h: '9. AI-generated content',
      blocks: [
        { p: 'Transcripts and summaries are created automatically and may contain errors, misunderstandings or omissions. Check important details, such as names, figures, decisions and dates, before relying on them. We do not guarantee that transcripts are fully accurate, that summaries are complete or that the Service works without interruption.' },
      ],
    },
    {
      h: '10. Limitation of liability',
      blocks: [
        { p: 'The Service is provided as is. To the extent permitted by law, we are not liable for lost data, inaccurate transcripts, missed recordings, indirect damage or lost profit, or for third-party services and faults that you have chosen to connect to Tilk.' },
        { p: 'Our total liability is limited to what you have paid for Tilk during the last twelve months. The limitation does not apply in cases of intent or gross negligence, and your rights as a consumer under mandatory law are not affected.' },
        { p: 'Because your recordings are stored on your device, you are responsible for keeping backups of anything you want to keep.' },
      ],
    },
    {
      h: '11. Ending and deleting',
      blocks: [
        { h3: '11.1 You can end' },
        {
          ul: [
            'Cancel the subscription in your App Store settings.',
            'Delete your account in the app (Profile, then Delete account). Your account, plan and usage data are then deleted at our side.',
            'Disconnect the computer in Tilk for desktop and delete local data, then remove the program.',
            'Stop using the Service.',
          ],
        },
        { p: 'Content stored on your devices remains until you delete it yourself.' },
        { h3: '11.2 We can end' },
        {
          ul: [
            'We may suspend or delete accounts that breach the Terms.',
            'Free accounts without an organisation or paid plan that have been inactive for 90 days are deleted automatically, after a notification 15 days before.',
            'We may end the Service entirely with 30 days’ notice.',
          ],
        },
      ],
    },
    {
      h: '12. Changes to the Terms',
      blocks: [
        { p: 'We may update the Terms. For material changes we will notify you in the app or on the website. If you continue to use Tilk after the change you accept the new Terms. If you do not accept the change you can end your account.' },
      ],
    },
    {
      h: '13. Governing law and disputes',
      blocks: [
        { p: 'Swedish law applies. Disputes are settled by Swedish courts, unless mandatory consumer law provides otherwise. As a consumer you may also turn to the Swedish National Board for Consumer Disputes (ARN).' },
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
        { p: 'Vi tar säkerheten på allvar. Har du hittat en sårbarhet i Tilk, mejla contact@tilk.app med rubriken "Säkerhet". Beskriv vad du hittat, vilken app och version, och hur vi kan återskapa det. Du får svar från oss inom tre arbetsdagar.' },
        { p: 'Maskinläsbar kontaktinformation finns på /.well-known/security.txt.' },
      ],
    },
    {
      h: 'Så hanterar vi din rapport',
      blocks: [
        { p: 'Vi bekräftar mottagandet, bedömer allvaret, rättar felet och publicerar information när användare hunnit uppdatera. Vi går gärna på samordnad publicering, normalt inom 90 dagar. Vi vidtar inga rättsliga åtgärder mot dig som rapporterar i god tro, inte tar del av andras data, inte stör tjänsten och ger oss rimlig tid att rätta.' },
      ],
    },
    {
      h: 'Uppdateringar och supportperiod',
      blocks: [
        { p: 'Säkerhetsuppdateringar är alltid gratis. Datorappen kontrollerar automatiskt om det finns en ny version och installerar den när du godkänner. iPhone-, iPad- och Apple Watch-appen uppdateras via App Store.' },
        { p: 'Vi tillhandahåller säkerhetsuppdateringar för varje Tilk-app under minst fem år från det att en version först görs tillgänglig, och så länge appen erbjuds. Äldre operativsystemversioner som tillverkaren själv slutat stödja kan vi sluta stödja efter förvarning i appen. Vi rekommenderar att du alltid kör senaste versionen.' },
      ],
    },
    {
      h: 'Rättade sårbarheter',
      blocks: [{ p: 'Inga rapporterade sårbarheter har ännu rättats. Här publicerar vi framöver datum, berörda versioner, allvar och rättad version, med tack till den som rapporterade.' }],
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
        { p: 'We take security seriously. If you have found a vulnerability in Tilk, email contact@tilk.app with the subject "Security". Describe what you found, which app and version, and how we can reproduce it. You will get a reply from us within three working days.' },
        { p: 'Machine-readable contact information is available at /.well-known/security.txt.' },
      ],
    },
    {
      h: 'How we handle your report',
      blocks: [
        { p: 'We acknowledge receipt, assess the severity, fix the issue and publish information once users have had time to update. We are happy to coordinate disclosure, normally within 90 days. We take no legal action against anyone who reports in good faith, does not access other people’s data, does not disrupt the service and gives us reasonable time to fix the issue.' },
      ],
    },
    {
      h: 'Updates and support period',
      blocks: [
        { p: 'Security updates are always free. The desktop app automatically checks for a new version and installs it when you approve. The iPhone, iPad and Apple Watch app is updated through the App Store.' },
        { p: 'We provide security updates for each Tilk app for at least five years from the time a version is first made available, and as long as the app is offered. We may stop supporting older operating system versions that the manufacturer no longer supports, after notice in the app. We recommend that you always run the latest version.' },
      ],
    },
    {
      h: 'Fixed vulnerabilities',
      blocks: [{ p: 'No reported vulnerabilities have been fixed yet. Going forward we will publish the date, affected versions, severity and fixed version here, with thanks to the reporter.' }],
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
        { p: 'Tilk är avsett för transkribering och anteckning av möten och för diktering. Använd appen på en enhet du själv kontrollerar, med uppdaterat operativsystem och skärmlås, och skydda ditt konto med ett starkt lösenord. Dela inte din kopplingskod med andra. Spela inte in samtal utan att deltagarna känner till det.' },
        { p: 'Produktens namn och version visas i appen under Inställningar, Om Tilk.' },
      ],
    },
    {
      h: 'Installera, uppdatera och ta ur bruk',
      blocks: [
        {
          ul: [
            'Installera appen från App Store, eller för datorn från tilk.app/download.',
            'Uppdateringar: mobilappen via App Store; datorappen kontrollerar automatiskt och installerar när du godkänner.',
            'Radera data: radera kontot i appen (Profil, Radera konto). På datorn finns en knapp för att koppla bort och radera lokal data; ta därefter bort programmet.',
            'Tillägget för AI-assistent på datorn installeras och tas bort i datorappens inställningar. Det kan bara läsa dina möten.',
          ],
        },
      ],
    },
    {
      h: 'Supportperiod',
      blocks: [{ p: 'Säkerhetsuppdateringar tillhandahålls i minst fem år från att en version först görs tillgänglig. Se tilk.app/security.' }],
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
        { p: 'Tilk is intended for transcribing and taking notes of meetings and for dictation. Use the app on a device you control yourself, with an up-to-date operating system and a screen lock, and protect your account with a strong password. Do not share your pairing code with others. Do not record conversations without the participants knowing.' },
        { p: 'The product name and version are shown in the app under Settings, About Tilk.' },
      ],
    },
    {
      h: 'Install, update and decommission',
      blocks: [
        {
          ul: [
            'Install the app from the App Store, or for the computer from tilk.app/en/download.',
            'Updates: the mobile app via the App Store; the desktop app checks automatically and installs when you approve.',
            'Delete data: delete the account in the app (Profile, Delete account). On the computer there is a button to disconnect and delete local data; then remove the program.',
            'The extension for an AI assistant on your computer is installed and removed in the desktop app settings. It can only read your meetings.',
          ],
        },
      ],
    },
    {
      h: 'Support period',
      blocks: [{ p: 'Security updates are provided for at least five years from the time a version is first made available. See tilk.app/en/security.' }],
    },
    {
      h: 'Software bill of materials',
      blocks: [{ p: 'A list of software components (SBOM) can be provided on request to contact@tilk.app.' }],
    },
  ],
}
