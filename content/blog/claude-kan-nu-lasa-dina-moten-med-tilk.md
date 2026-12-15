---
title: "Nu kan Claude läsa dina möten – så fungerar Tilks koppling för Mac"
description: "Tilk för Mac har ett tillägg för Claude Desktop. Här är vad det gör möjligt för svenska företag och föreningar, hur den krypterade kopplingen fungerar och vad som skiljer om du slår på den eller inte."
date: "2026-12-15"
tags: ["Claude", "MCP", "Mac", "Säkerhet"]
---

Du har haft femton möten den här månaden. Någon gång i mitten sades något om fönsterbytet, och nu minns ingen vad. Tidigare betydde det att öppna ett möte i taget och leta. Nu kan du fråga.

Tilk för Mac har fått ett tillägg för Claude Desktop. Med det kan du ställa frågor om dina möten i vanlig text, och Claude söker igenom dem åt dig. Det här inlägget går igenom vad det betyder i vardagen, hur kopplingen är byggd och, minst lika viktigt, vad som händer med dina möten om du slår på den jämfört med om du bara fortsätter använda appen som vanligt.

## Kort sammanfattat

- Tillägget låter Claude **söka i och läsa** dina möten på din Mac. Claude kan inte ändra, skapa eller radera något.
- Mötena skickas från telefonen till datorn **krypterade**, och ligger krypterade på datorn.
- Allt är **avstängt tills du själv kopplar din dator** och installerar tillägget. Om du inte gör det är ingenting annorlunda.
- Det Claude läser skickas vidare till Claudes leverantör när du ställer frågor. Det är den delen du själv avgör om du vill acceptera.

## Vad som blivit möjligt

Tilk har hittills gjort ett möte i taget: du spelar in, får en sammanfattning och ett färdigt dokument. Med kopplingen går det att arbeta över alla möten på en gång. Några exempel på frågor:

- "Vad beslutade vi om budgeten på styrelsemötet i förra veckan?"
- "Lista allt jag har lovat göra efter kundmötena den här månaden."
- "Har vi pratat om fönsterbytet förut? Vad sades då?"
- "Skriv ett uppföljningsmejl utifrån gårdagens möte."

För en förening betyder det att årsmötets beslut går att hitta i stället för att bläddra i gamla protokoll. För ett litet företag betyder det att löften till kunder inte försvinner mellan två möten. Och för alla som ska skriva något på grundval av vad som sades, ett mejl, en offert eller en rapport, finns underlaget en fråga bort.

Claude får fem skrivskyddade verktyg: lista möten, söka i möten, läsa en sammanfattning, läsa en hel utskrift och hämta åtgärder med ansvarig och datum. Det är allt. Inget av dem kan ändra något i Tilk.

## Så fungerar den krypterade kopplingen

För att Claude ska kunna läsa dina möten behöver mötena finnas på din dator. De ligger ju annars bara på telefonen. Så här går det till:

1. **Du installerar Tilk för Mac** och datorn visar en QR-kod.
2. **Du skannar koden med telefonen** och godkänner i en ruta som berättar att det Claude läser skickas vidare till Claudes leverantör. Först då är datorn kopplad. Du behöver en betald plan (Basic, Pro eller Enterprise), och du kan koppla upp till två datorer.
3. **Nycklarna skapas på de två enheterna.** Telefonen och datorn kommer överens om en delad nyckel via QR-koden. Den nyckeln lämnar aldrig dina enheter.
4. **Telefonen krypterar varje möte** och lägger det i en brevlåda på vår server. Datorn hämtar det, avkrypterar det och kvitterar, och då försvinner det ur brevlådan. Ligger något kvar raderas det senast efter 30 dagar.
5. **På datorn ligger mötena krypterade** i en lokal databas, och nyckeln till den finns i Mac-nyckelringen.

Det som gör att vi inte kan läsa mötena i brevlådan är att nyckeln bara finns hos dig. Vi ser att något har skickats och ungefär hur stort det är, men inte vad det innehåller.

Varje månad frågar appen dessutom: "Vill du fortfarande vara kopplad till din dator?" Svarar du nej, eller lämnar frågan obesvarad, stängs brevlådan. Om en dator inte har kunnat kontrolleras mot telefonen på 14 dagar slutar Claude-tillägget svara. På så sätt blir en bortglömd eller tappad dator inte en öppen dörr.

## Slår du på det, eller fortsätter som vanligt?

Det här är den viktigaste skillnaden, så här är båda vägarna.

**Du fortsätter använda appen som vanligt.** Då är ingenting annorlunda. Inget skickas till någon brevlåda, ingen dator är kopplad och inga möten finns utanför din telefon. Dina inspelningar, utskrifter och sammanfattningar ligger på din enhet, som tidigare.

**Du kopplar en dator.** Då skickas dina möten krypterade till den datorn, och du kan bestämma vilka som ska följa med. Först när du själv väljer Claude i inställningarna i Tilk för Mac installeras tillägget i Claude Desktop. Du kan när som helst koppla bort datorn på telefonen. Då raderas brevlådan och datorns kopia, och Claude har inget kvar att läsa.

För organisationer med Enterprise är datorkoppling avstängd som standard. Det är organisationens administratör som slår på den.

## Det du bör veta innan du slår på det

Vi vill vara tydliga med gränserna, eftersom det här handlar om dina möten.

- **Kryptering gäller kopplingen, inte allt.** Mötena är krypterade mellan telefon och dator och på datorn. Tilk som helhet är inte krypterat från ände till ände: när du transkriberar eller sammanfattar ett möte passerar det vår tjänst tillfälligt, som tidigare.
- **Det Claude läser lämnar Tilks skydd.** När du ställer en fråga skickas den text Claude läser till Claudes leverantör, enligt dina egna villkor med dem. Det går inte att hämta tillbaka i efterhand. Tänk efter innan du låter Claude läsa möten med känslig information.
- **Skrivskyddat med flit.** Mötestext är sådant andra har sagt, och en AI kan luras av text den läser. Därför har tillägget inga verktyg som kan ändra något.
- **Det fungerar med Claude Desktop på Mac.** Tillägget körs lokalt på din dator. Det finns ingen server hos oss som Claude ansluter till, så det fungerar inte i webbläsaren eller i mobilen. Windows är på väg.
- **Kontrollera svaren.** AI kan missa eller missförstå. Titta efter namn, siffror och beslut i sammanfattningen innan du agerar på dem.

## Så kommer du igång

Ladda ned Tilk för Mac från [tilk.app/download](/download), skanna QR-koden med telefonen och välj Claude i inställningarna. Har du frågor om hur det fungerar kan du läsa mer på [sidan om Claude och Tilk](/mcp), eller skriva till contact@tilk.app.
