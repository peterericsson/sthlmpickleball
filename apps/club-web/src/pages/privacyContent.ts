import type { Lang } from "../i18n";

export type PrivacySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type PrivacyCopy = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string[];
  sections: PrivacySection[];
  contactTitle: string;
  contactBody: string;
  contactEmail: string;
};

const SV: PrivacyCopy = {
  eyebrow: "Integritet",
  title: "Integritetspolicy",
  updated: "Senast uppdaterad: 26 december 2026",
  intro: [
    "STHLM Pickleball Club, organisationsnummer 802550-2371, ideell förening med säte i Stockholm, är personuppgiftsansvarig för behandlingen av personuppgifter som beskrivs i denna policy.",
    "Vi behandlar personuppgifter enligt EU:s dataskyddsförordning (GDPR) och strävar efter att samla in så få uppgifter som möjligt. Frågor om integritet och personuppgifter skickas till hello@sthlmpickleball.se.",
  ],
  sections: [
    {
      title: "Vilka uppgifter vi behandlar",
      paragraphs: [
        "När du ansöker om medlemskap eller är medlem behandlar vi namn, e-postadress, telefonnummer om du lämnar det, medlemskategori, inträdesdatum, status och uppgifter om medlemsavgifter och deltagande i aktiviteter. Vi samlar inte in personnummer eller känsliga personuppgifter om det inte krävs för ett särskilt ändamål.",
        "När du kontaktar oss behandlar vi namn, e-postadress och innehållet i ditt meddelande.",
        "När du deltar i evenemang, ligor eller tävlingar behandlar vi anmälningsuppgifter, deltagande och resultat. Namn och resultat kan publiceras på webbplatsen.",
        "När du besöker webbplatsen kan teknisk information såsom IP-adress, webbläsare, tidpunkt och begärd sida behandlas i serverloggar hos vår hostingleverantör. Webbplatsen sparar språkval och offentlig klubbprofil, till exempel namn, logotyp och färger, i lokal lagring i din webbläsare och kan spara en publiceringsnyckel i sessionslagring. Vi använder inte cookies för spårning eller annonsering i nuläget.",
      ],
    },
    {
      title: "Ändamål och rättslig grund",
      bullets: [
        "Administrera medlemskap och fullgöra föreningens skyldigheter enligt stadgarna – berättigat intresse och, när det behövs, avtal.",
        "Hantera anmälningar, evenemang, ligor och tävlingar samt publicera resultat – berättigat intresse och, när det krävs, samtycke.",
        "Svara på frågor och hantera kontakt – berättigat intresse.",
        "Sköta bokföring och uppfylla rättsliga skyldigheter – rättslig förpliktelse.",
        "Driva, säkra och förbättra webbplatsen – berättigat intresse.",
        "Skicka information eller nyhetsbrev – endast med ditt samtycke.",
      ],
    },
    {
      title: "Mottagare och biträden",
      paragraphs: [
        "Vi säljer aldrig personuppgifter. Uppgifter kan delas med tjänsteleverantörer som hjälper oss att driva föreningen och webbplatsen, till exempel AWS för drift, hosting och DNS, Migadu för e-post, Casper Play för publicerat evenemangsinnehåll samt bank/Swish och Google Workspace eller Google Forms när dessa används.",
        "Leverantörer som behandlar personuppgifter för vår räkning är personuppgiftsbiträden och regleras av avtal. Uppgifter kan lämnas ut till myndigheter när lag kräver det.",
        "Om personuppgifter överförs utanför EU/EES sker det med lämpliga skyddsåtgärder, till exempel EU-kommissionens standardavtalsklausuler.",
      ],
    },
    {
      title: "Lagring och gallring",
      bullets: [
        "Medlemsuppgifter sparas så länge medlemskapet gäller och därefter så länge det behövs för administration och rättsliga krav.",
        "Underlag för bokföring sparas i minst sju år enligt bokföringslagen.",
        "Kontaktärenden gallras när ärendet är avslutat om det inte finns annat lagkrav eller berättigat intresse att spara dem.",
        "Webbplatsloggar sparas under en begränsad tid och gallras eller anonymiseras när de inte längre behövs för säkerhet och felsökning.",
        "Protokoll och handlingar av betydelse för föreningens historia kan arkiveras längre.",
      ],
    },
    {
      title: "Dina rättigheter",
      paragraphs: [
        "Du har rätt att begära tillgång till dina personuppgifter, rättelse, radering, begränsning av behandling och dataportabilitet. Du har också rätt att invända mot behandling som stöds av berättigat intresse och att när som helst återkalla samtycke utan att det påverkar tidigare behandling.",
        "Kontakta oss på hello@sthlmpickleball.se för att utöva dina rättigheter. Vi svarar utan onödigt dröjsmål och senast inom en månad.",
        "Om du anser att vi behandlar dina personuppgifter felaktigt kan du lämna klagomål till Integritetsskyddsmyndigheten (IMY), www.imy.se.",
      ],
    },
    {
      title: "Säkerhet",
      paragraphs: [
        "Vi begränsar åtkomst till personuppgifter till personer som behöver dem för sitt uppdrag, använder MFA för administrativa konton, krypterad anslutning (HTTPS) och rimliga tekniska och organisatoriska säkerhetsåtgärder.",
      ],
    },
    {
      title: "Cookies och lokal lagring",
      paragraphs: [
        "Webbplatsen använder inte cookies för spårning, analys eller annonsering i nuläget. Vi använder webbläsarens lokala lagring för språkval och offentlig klubbprofil samt sessionslagring för eventuell publiceringsnyckel. Om vi börjar använda analysverktyg eller andra cookies uppdaterar vi denna policy och ber om samtycke när det krävs.",
      ],
    },
    {
      title: "Ändringar",
      paragraphs: [
        "Policyn kan uppdateras när verksamheten eller lagstiftningen ändras. Den senaste versionen publiceras alltid här med datum.",
      ],
    },
  ],
  contactTitle: "Kontakt",
  contactBody:
    "STHLM Pickleball Club, organisationsnummer 802550-2371, Stockholm, Sverige. E-post: hello@sthlmpickleball.se.",
  contactEmail: "hello@sthlmpickleball.se",
};

const EN: PrivacyCopy = {
  eyebrow: "Privacy",
  title: "Privacy policy",
  updated: "Last updated: 26 December 2026",
  intro: [
    "STHLM Pickleball Club, organisation number 802550-2371, a non-profit association registered in Stockholm, Sweden, is the controller for the processing of personal data described in this policy.",
    "We process personal data in accordance with the EU General Data Protection Regulation (GDPR) and aim to collect as little data as possible. Questions about privacy and personal data can be sent to hello@sthlmpickleball.se.",
  ],
  sections: [
    {
      title: "What data we process",
      paragraphs: [
        "When you apply for membership or are a member, we process your name, email address, phone number if you provide it, membership category, join date, status and information about membership fees and participation in activities. We do not collect personal identity numbers or sensitive personal data unless required for a specific purpose.",
        "When you contact us, we process your name, email address and the content of your message.",
        "When you participate in events, leagues or tournaments, we process registration details, participation and results. Names and results may be published on the website.",
        "When you visit the website, technical information such as IP address, browser, time and requested page may be processed in server logs at our hosting provider. The website stores your language choice and the public club profile, such as name, logo and colours, in your browser's local storage and may store a publishing key in session storage. We do not currently use cookies for tracking or advertising.",
      ],
    },
    {
      title: "Purposes and legal bases",
      bullets: [
        "Administering membership and fulfilling the association's obligations under its statutes – legitimate interest and, where needed, contract.",
        "Handling registrations, events, leagues and tournaments and publishing results – legitimate interest and, where required, consent.",
        "Answering questions and handling enquiries – legitimate interest.",
        "Keeping accounting records and complying with legal obligations – legal obligation.",
        "Operating, securing and improving the website – legitimate interest.",
        "Sending information or newsletters – only with your consent.",
      ],
    },
    {
      title: "Recipients and processors",
      paragraphs: [
        "We never sell personal data. Data may be shared with service providers that help us run the association and website, such as AWS for operations, hosting and DNS, Migadu for email, Casper Play for published event content, and banks/Swish and Google Workspace or Google Forms when these are used.",
        "Providers that process personal data on our behalf are data processors and are governed by agreements. Data may be disclosed to authorities where required by law.",
        "If personal data is transferred outside the EU/EEA, appropriate safeguards are used, such as the European Commission's standard contractual clauses.",
      ],
    },
    {
      title: "Storage and deletion",
      bullets: [
        "Membership data is kept for as long as the membership is active and thereafter for as long as needed for administration and legal claims.",
        "Accounting records are kept for at least seven years under Swedish accounting law.",
        "Contact enquiries are deleted when the matter is closed unless another legal requirement or legitimate interest requires them to be kept.",
        "Website logs are kept for a limited time and deleted or anonymised when no longer needed for security and troubleshooting.",
        "Minutes and documents of importance to the association's history may be archived for longer.",
      ],
    },
    {
      title: "Your rights",
      paragraphs: [
        "You have the right to request access to your personal data, rectification, erasure, restriction of processing and data portability. You also have the right to object to processing based on legitimate interest and to withdraw consent at any time without affecting prior processing.",
        "Contact us at hello@sthlmpickleball.se to exercise your rights. We respond without undue delay and within one month at the latest.",
        "If you believe that we are processing your personal data incorrectly, you can lodge a complaint with the Swedish Authority for Privacy Protection (IMY), www.imy.se.",
      ],
    },
    {
      title: "Security",
      paragraphs: [
        "We limit access to personal data to people who need it for their duties, use MFA for administrative accounts, use encrypted connections (HTTPS) and apply reasonable technical and organisational security measures.",
      ],
    },
    {
      title: "Cookies and local storage",
      paragraphs: [
        "The website does not currently use cookies for tracking, analytics or advertising. We use browser local storage for language selection and the public club profile, and session storage for any publishing key. If we start using analytics tools or other cookies, we will update this policy and ask for consent where required.",
      ],
    },
    {
      title: "Changes",
      paragraphs: [
        "This policy may be updated when our activities or legislation change. The latest version is always published here with a date.",
      ],
    },
  ],
  contactTitle: "Contact",
  contactBody:
    "STHLM Pickleball Club, organisation number 802550-2371, Stockholm, Sweden. Email: hello@sthlmpickleball.se.",
  contactEmail: "hello@sthlmpickleball.se",
};

export const PRIVACY_COPY: Record<Lang, PrivacyCopy> = { sv: SV, en: EN };
