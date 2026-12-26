# STHLM Pickleball Club – Operating Model & Roadmap 2027

> Levande arbetsdokument för styrelsen | Version 0.3 | 2026-12-26

## 1. Bakgrund och mål

Friends of Pickla har beslutat att byta namn till STHLM Pickleball Club. Utgångspunkten är att samma ideella förening och organisationsnummer behålls. Vi ska etablera ett digitalt kansli med låga fasta kostnader, föreningsägd information och enkla arbetssätt. Vi avstår från inköpta föreningsplattformar som laget.se och Idrottsarenan och håller öppet för Svenska Pickleballförbundets eventuella framtida ekosystem under 2027.

## 2. Nuläge och prioriteringar

| Aktivitet | Status | Föreslagen ansvarig | Prioritet |
|---|---|---|---|
| Beslut om namnbyte | Beslutat enligt uppgift | Styrelsen | P0 |
| Justera protokoll från extra föreningsmöte | Pågår | Sekreterare/justerare | P0 |
| Fastställa slutlig stadgeversion | Kontroll återstår | Styrelsen | P0 |
| Anmäla namnbyte till Skatteverket | Pågår (Magnus Ehntorp, ordförande) | Firmatecknare | P0 |
| Skicka protokoll och stadgar till förbundet | Återstår | Förbundsansvarig | P0 |
| Bankkonto | Finns | Kassör | — |
| Uppdatera bankens kunduppgifter | Återstår | Kassör | P1 |
| Registrera sthlmpickleball.se | Klar – registrerad med RabbitEye AB som interimistisk registrant; webb och e-post i drift | IT-ansvarig | — |
| AWS Nonprofit Credit Program | Utreds senare | IT-ansvarig | P2 |
| AWS-baserad webbplats | Avvaktar etablerad infrastruktur | IT-ansvarig | P2 |
| Google for Nonprofits | Ansökan återstår | IT-ansvarig | P1 |
| Digitalt kansli och medlemsprocess | Planerat | Styrelsen | P1 |

P0 = omgående, P1 = nästa steg, P2 = senare. Ansvariga är rollförslag, inte beslutade tilldelningar.

## 3. Formellt namnbyte

### 3.1 Protokoll och stadgar

- [ ] Justera och underteckna protokollet från det extra föreningsmötet enligt stadgarna.
- [ ] Kontrollera att beslutet tydligt anger tidigare namn, nytt namn och stadgeändring.
- [ ] Kontrollera att stadgarnas krav på kallelse, majoritet och eventuellt flera möten är uppfyllda.
- [ ] Spara antagna stadgar med beslutsdatum och versionsnummer.
- [ ] Arkivera tidigare stadgar och originalprotokoll.

### 3.2 Skatteverket

Använd [SKV 2020 – Ändring av adress, namn och säte](https://www.skatteverket.se/foretag/etjanserochblanketter/blanketterbroschyrer/blanketter/info/2020.4.71004e4c133e23bf6db800049898.html). Ansök inte om nytt organisationsnummer vid ett rent namnbyte.

- [ ] Ladda ner aktuell blankett.
- [ ] Ange Friends of Pickla, befintligt organisationsnummer och det nya namnet STHLM Pickleball Club.
- [ ] Ange från vilket datum namnet ska gälla enligt beslutet.
- [ ] Låt behörig firmatecknare skriva under.
- [ ] Bifoga justerat protokoll som styrker namnbytet; ha uppdaterade stadgar tillgängliga och bifoga gärna dessa.
- [ ] Skicka enligt adressen på aktuell blankett eller Skatteverkets anvisningar.
- [ ] Spara inskickade handlingar och följ upp registreringen.
- [ ] Begär vid behov ett aktuellt organisationsnummerbevis med det nya namnet.
- [ ] Kontrollera om adress, ombud eller eventuella andra registreringar också behöver ändras. Om föreningen är registrerad hos Bolagsverket, kontrollera även behovet av ändring där.

[Källa: Skatteverket – anmäl ändringar](https://www.skatteverket.se/foretagochorganisationer/foreningar/anmalandringarochadress.4.70ac421612e2a997f85800030595.html)

### 3.3 Svenska Pickleballförbundet

- [ ] Skicka justerat protokoll och nya stadgar till förbundet.
- [ ] Ange gammalt och nytt namn, organisationsnummer och kontaktperson.
- [ ] Be om bekräftelse på att namnbytet registrerats och fråga om ytterligare underlag krävs.
- [ ] Komplettera vid behov med Skatteverkets bekräftelse när den finns.
- [ ] Kontrollera att eventuella förbundsregister, tävlingssystem och kontaktuppgifter uppdateras.

Detta kan initieras parallellt med Skatteverket. Förbundets exakta handläggningsrutin är ännu inte verifierad.

### 3.4 Banken

Befintligt konto bör kunna behållas om organisationsnumret är oförändrat. Bankens egna rutiner gäller.

- [ ] Kontakta banken och begär instruktioner för namnändring av ideell förening.
- [ ] Förbered justerat protokoll, nya stadgar och Skatteverkets bekräftelse.
- [ ] Kontrollera firmatecknare, fullmakter, internetbanksbehörigheter och kundkännedom.
- [ ] Be banken uppdatera kontohavarnamn, eventuellt Swish Företag, bankgiro och kort.
- [ ] Verifiera att betalningsuppgifter är oförändrade och att rätt namn visas för betalare.
- [ ] Uppdatera fakturamallar, medlemsinformation, avtal och andra externa register.

Exempel på bankrutin: [Sparbanken Skåne – ändra föreningsuppgifter](https://www.sparbankenskane.se/foretag/bli-kund/bli-foreningskund/andra-uppgifter-om-forening.html). Den egna banken är inte angiven.

## 4. Digital arkitektur

```mermaid
flowchart TD
    A[STHLM Pickleball Club] --> B[AWS Route 53: domän och DNS]
    B --> C[AWS: framtida webbplats]
    B --> D[Google Workspace for Nonprofits]
    D --> E[Gmail och Groups]
    D --> F[Drive, Docs, Sheets, Forms, Calendar]
    F --> G[Medlemsadministration och digitalt kansli]
    G -. Export och framtida integration .-> H[Svenska Pickleballförbundet]
```

### 4.1 Domänregistrering i AWS Route 53

AWS stöder direktregistrering av .se. Det finns därför inget tekniskt behov av en separat registrar eller Cloudflare. Initialt används IT-ansvarigs befintliga AWS-konto. Föreningen ska stå som registrant. Dokumentera tillfälligt kontoägande, åtkomst, kostnader och överlämningsplan. Använd separat hosted zone, MFA och begränsade behörigheter. På sikt etableras ett föreningskontrollerat AWS-konto.

**Interimistisk registrant (2026-12-26):** Domänen är registrerad med **RabbitEye AB** (org.nr 559002-6661) som registrant och teknisk kontakt i avvaktan på att namnbytet till STHLM PICKLEBALL CLUB registreras hos Skatteverket. Domänen, webbplatsen och e-posten är avsedda för föreningen. Styrelsen behöver bekräfta och protokollföra interimsordningen. Resurser, kostnader och överlämningsplan finns i [interim-registrant.md](../club/interim-registrant.md).

- [ ] Kontrollera tillgänglighet för `sthlmpickleball.se` i Route 53 → Registered domains → Register domains.
- [ ] Kontrollera aktuell registrerings- och förnyelseavgift före köp.
- [ ] Registrera med föreningen som organisation och med korrekta innehavaruppgifter. Använd inte privatperson som innehavare.
- [ ] Om registreringsunderlag ännu visar Friends of Pickla: invänta uppdaterat bevis eller fråga AWS Support hur namnbytet ska hanteras. Kontrollera tillgänglighet direkt, men lämna inte motstridiga registrantuppgifter.
- [ ] Slutför .se-verifieringen via AWS Support. Sedan 1 oktober 2025 krävs ytterligare verifiering; för organisationer anger AWS registreringsbevis och vid behov adressbevis. Kontrollera att organisationsnummerbevis accepteras för ideell förening.
- [ ] Aktivera automatisk förnyelse och kontrollera betalningsmetod.
- [ ] Använd en fungerande kontaktadress som inte är beroende av den nya domänen innan den aktiverats.
- [ ] Säkerställ att rätt public hosted zone finns och att registrerade namnservrar matchar den. Undvik dubbla zoner.
- [ ] Överväg DNSSEC och dokumentera nyckelhantering, kostnad och DS-poster.
- [ ] Begränsa IAM-behörighet för domänöverföring, särskilt `route53domains:RetrieveDomainAuthCode`. AWS anger att .se saknar stöd för transfer lock och privacy protection.

Källor: [AWS .se-regler](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/se.html), [Route 53-priser](https://aws.amazon.com/route53/pricing/), [AWS Console](https://console.aws.amazon.com/route53/).

### 4.2 AWS Nonprofit och framtida webbplats

Webbplats och hostingarkitektur skjuts upp tills domän, DNS och Google Workspace är etablerade. IT-ansvarig löser webbplatsen senare.

- [ ] Undersök behörighet och aktuella villkor för [AWS Nonprofit Credit Program](https://aws.amazon.com/government-education/nonprofits/nonprofit-credit-program/).
- [ ] Etablera föreningsägt AWS-konto och ansök om eventuella krediter enligt programmets villkor.
- [ ] Planera flytt av domänregistrering och hosted zone separat. En hosted zone behöver normalt återskapas i målkontot; kopiera poster och planera namnserverbyte inklusive eventuell DNSSEC/DS-hantering så att e-post inte störs.
- [ ] Dokumentera kostnader, åtkomst och återställning. Använd MFA och budgetlarm.
- [ ] Besluta om webbplats först när grundinfrastrukturen är klar.

Krediter och behörighet är inte bekräftade; budgetera ordinarie AWS-priser tills annat är godkänt.

### 4.3 Google Workspace for Nonprofits

Svenska ideella föreningar kan ansöka; godkännande av Google/Goodstack är inte garanterat. Använd det uppdaterade juridiska namnet och underlag som överensstämmer.

- [ ] Förbered organisationsnummerbevis, stadgar, protokoll och behörig kontaktperson.
- [ ] Ansök på [Google for Nonprofits](https://www.google.com/nonprofits/).
- [ ] Slutför Goodstacks verifiering och aktivera Workspace-erbjudandet enligt Googles instruktioner.
- [ ] Verifiera domänen med Googles TXT-post i Route 53.
- [ ] Lägg in MX enligt Google Admins aktuella instruktioner.
- [ ] Konfigurera SPF (en enda SPF-post, med alla legitima avsändare), DKIM och DMARC. Börja med övervakning och skärp policyn efter verifiering av legitima avsändare.
- [ ] Testa inkommande och utgående e-post samt autentisering.
- [ ] Skapa minst två individuella administratörskonton, MFA och dokumenterad återställning.
- [ ] Använd separata privilegierade konton där möjligt och granska behörigheter vid styrelsebyten.

[Källa: Googles behörighetskrav](https://support.google.com/nonprofits/answer/3215869?co=GENIE.CountryCode%3DSE&hl=en-SE)

### 4.4 E-poststruktur

Personliga konton: `fornamn.efternamn@sthlmpickleball.se`. Funktionsadresser via Groups eller alias efter behov, med korrekt åtkomst och inställningar för externa avsändare.

| Adress (före @sthlmpickleball.se) | Funktion |
|---|---|
| info | Allmän kontakt |
| styrelse | Intern styrelsekommunikation |
| ordforande | Ordförande |
| ekonomi | Kassör |
| medlem | Medlemsärenden |
| aktivitet | Aktiviteter |
| tavling | Tävling |
| partner | Samarbeten |
| admin | IT-kontakt, inte delat administratörskonto |

Börja med info, styrelse, ekonomi och medlem; utöka vid behov.

## 5. Digitalt kansli

Använd delade enheter i Google Drive där föreningen äger dokumenten. Separera åtkomstgrupper för känslig information.

```text
01 Styrelse & styrning
02 Ekonomi
03 Medlemmar (begränsad åtkomst)
04 Sport & verksamhet
05 Marknad & kommunikation
06 Partners & sponsorer
07 Förbund & externa relationer
08 IT & digitalisering
09 Mallar & processer
99 Arkiv / Friends of Pickla
```

- [ ] Skapa delade enheter och åtkomstgrupper.
- [ ] Migrera relevanta befintliga handlingar med bibehållen historik.
- [ ] Skapa mallar för agenda, protokoll, beslut, verksamhetsplan och budget.
- [ ] Skapa gemensam kalender och aktivitetslista med ansvarig, deadline och status.
- [ ] Dokumentera onboarding, offboarding, backup och återställning.

## 6. Organisation och arbetssätt

| Ansvarsområde | Leverans |
|---|---|
| Styrelse och styrning | Stadgar, möten, beslut och uppföljning |
| Ekonomi | Budget, betalningar, bokföring och rapportering |
| Medlemmar | Ansökningar, register och medlemsservice |
| Sport och tävling | Träningar, aktiviteter och tävlingar |
| Kommunikation | Webb, e-post, sociala medier och grafisk profil |
| Partners | Sponsorer och samarbeten |
| IT | AWS, Workspace, säkerhet och dokumentation |
| Förbund | Förbundskontakt och framtida integration |

En person kan ha flera roller. Styrelsen beslutar ansvarsfördelning. Förslagsvis hålls styrelsemöte månadsvis med beslutslogg, uppgiftslista och ekonomisk uppföljning. Årsmöte och övriga formella möten följer stadgarna.

## 7. Medlemsadministration

Initial lösning: Google Forms → behörighetsskyddat Sheets-register → medlemsbeslut enligt stadgar → betalning via föreningens bank/Swish → avstämning → medlemsbekräftelse.

- [ ] Fastställ medlemsavgift och medlemskategorier enligt stadgar och beslut.
- [ ] Skapa formulär och integritetsinformation.
- [ ] Använd stabilt medlems-ID, namn, nödvändiga kontaktuppgifter, kategori, inträdesdatum, status och betalningsstatus.
- [ ] Undvik personnummer och andra extra uppgifter om de inte behövs för ett dokumenterat ändamål.
- [ ] Fastställ rättslig grund, åtkomst, gallring och rutiner för registrerades rättigheter.
- [ ] Kontrollera personuppgiftsbiträdesvillkor och eventuella tredjelandsöverföringar för valda tjänster.
- [ ] Dokumentera dataformat och exportera till CSV vid behov. Förvara exporter säkert.
- [ ] Håll bokföring separat från medlemsregistret och säkerställ tillämpliga bokföringskrav.

## 8. Roadmap 2027

| Period | Fokus | Leverans |
|---|---|---|
| Nu / januari | Formellt namnbyte | Justerat protokoll, stadgar, Skatteverket, förbund, bank och domän |
| Q1 | Digital grund | Route 53, Workspace, digitalt kansli, roller och medlemsprocess |
| Q2 | Verksamhet | Medlemsrekrytering, aktiviteter, tävlingar och partnerskap |
| Q3 | Uppföljning | Ekonomi, medlemsutveckling, processförbättring och förbundsdialog |
| Q4 | Eventuell integration | Utvärdera förbundslösning, datamappning och plan för 2028 |

Förbundets tidplan är inte bekräftad. Följ utvecklingen kvartalsvis och investera inte i egen komplex medlemsplattform innan behovet är tydligt.

## 9. IT-budget

| Post | Budgetprincip |
|---|---|
| .se-domän | Årlig AWS-avgift, verifieras före registrering |
| Route 53 hosted zone | Normalt 0,50 USD/månad för en av de första 25 zonerna, plus eventuella DNS-frågor |
| AWS-webb | Avvaktar; budgeteras separat senare |
| DNSSEC | Eventuella KMS-kostnader tillkommer |
| Google Workspace for Nonprofits | 0 kr i grundlicens om ansökan godkänns och kostnadsfri nivå väljs |
| Inköpt föreningsplattform | 0 kr |
| Bank och bokföring | Separat budget |

Ingen total fast kostnad fastställs innan AWS-arkitektur, aktuella priser, valutakurs och Google-godkännande är kända.

## 10. Föreslagna styrelsebeslut

- [ ] Godkänn AWS Route 53 i IT-ansvarigs befintliga konto som interimslösning, med föreningen som registrant och planerad flytt till föreningsägt konto.
- [ ] Godkänn ansökan om Google for Nonprofits.
- [ ] Utse ansvariga för namnbyte, bank, förbund och IT.
- [ ] Godkänn interimslösning för medlemsadministration med GDPR-rutiner.
- [ ] Avstå från inköpta föreningsplattformar tills vidare.
- [ ] Fastställ budget och följ upp förbundets systemutveckling kvartalsvis.

## 11. Öppna frågor

- Exakt datum för namnbytesbeslutet och om samtliga stadgekrav är uppfyllda.
- Vilken bank föreningen använder och dess specifika ändringsrutin.
- När namnbytet är registrerat: tidplan för flytt av domän, webb och e-post till föreningsägt AWS-konto och Google Workspace.
- Behörighet till AWS Nonprofit Credit Program, kreditvillkor och tidpunkt för kontoöverföring. Webbarkitektur beslutas senare.
- Vilket registreringsunderlag AWS och Goodstack accepterar för föreningen.
- Förbundets krav och tidplan för eventuellt framtida ekosystem.

## 12. Ändringslogg

| Version | Datum | Ändring |
|---|---|---|
| 0.1 | 2026-12-25 | Initial plan, uppdaterad med aktuellt nuläge och AWS-inriktning |
| 0.2 | 2026-12-25 | Tillfälligt privat AWS-konto, senare AWS Nonprofit-ansökan och uppskjuten webbplats |
| 0.3 | 2026-12-26 | Domän, webb och e-post i drift; interimistisk registrant RabbitEye AB dokumenterad; SKV 2020 pågår |
