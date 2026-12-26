import type { Lang } from "../i18n";

export type AboutFact = {
  label: string;
  value: string;
  href?: string;
};

export type AboutCopy = {
  eyebrow: string;
  title: string;
  lead: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  factsTitle: string;
  facts: AboutFact[];
  boardTitle: string;
  boardIntro: string;
  statutesTitle: string;
  statutesBody: string;
  statutesLink: string;
  statutesNote: string;
  membershipTitle: string;
  membershipParagraphs: string[];
  contactTitle: string;
  contactBody: string;
  contactEmail: string;
  privacyTitle: string;
  privacyBody: string;
  privacyLink: string;
};

export type BoardMember = {
  name: string;
  role: Record<Lang, string>;
  email?: string;
};

export const BOARD_MEMBERS: BoardMember[] = [
  {
    name: "Magnus Ehntorp",
    role: { sv: "Ordförande", en: "Chair" },
    email: "magnus@sthlmpickleball.se",
  },
  {
    name: "Lars Tonneman",
    role: { sv: "Ledamot", en: "Board member" },
    email: "lasse@sthlmpickleball.se",
  },
  {
    name: "Peter Ericsson",
    role: { sv: "Ledamot", en: "Board member" },
    email: "peter@sthlmpickleball.se",
  },
  {
    name: "Jonas Wallenman",
    role: { sv: "Ledamot", en: "Board member" },
    email: "jonas@sthlmpickleball.se",
  },
];

const SV: AboutCopy = {
  eyebrow: "Om klubben",
  title: "STHLM Pickleball Club",
  lead: "En ideell förening för pickleball i Stockholm – med spel, träning, ligor och tävlingar för medlemmar och gäster.",
  aboutTitle: "Föreningen",
  aboutParagraphs: [
    "STHLM Pickleball Club är en ideell förening med organisationsnummer 802550-2371 och säte i Stockholm. Föreningen arrangerar pickleballspel, träning, ligor och turneringar med fokus på en aktiv och inkluderande gemenskap.",
    "Föreningen hette tidigare Friends of Pickla. Namnbytet beslutades på en extra föreningsstämma den 21 december 2026. Föreningen är medlem i Svenska Pickleballförbundet.",
    "Verksamheten bygger på medlemmarnas engagemang. Vill du vara med och spela, hjälpa till eller stötta föreningen är du välkommen att höra av dig.",
  ],
  factsTitle: "Fakta",
  facts: [
    { label: "Namn", value: "STHLM Pickleball Club" },
    { label: "Organisationsnummer", value: "802550-2371" },
    { label: "Föreningstyp", value: "Ideell förening" },
    { label: "Säte", value: "Stockholm, Sverige" },
    { label: "Förbund", value: "Svenska Pickleballförbundet" },
    {
      label: "Kontakt",
      value: "hello@sthlmpickleball.se",
      href: "mailto:hello@sthlmpickleball.se",
    },
  ],
  boardTitle: "Styrelsen",
  boardIntro:
    "Styrelsen väljs av årsmötet och ansvarar för föreningens verksamhet mellan årsmötena.",
  statutesTitle: "Stadgar",
  statutesBody:
    "Föreningens stadgar antogs på en extra föreningsstämma den 21 december 2026 och beskriver bland annat ändamål, medlemskap, årsmöte, styrelse och revision.",
  statutesLink: "Läs stadgarna (PDF, svenska)",
  statutesNote: "Stadgarna finns endast på svenska.",
  membershipTitle: "Medlemskap",
  membershipParagraphs: [
    "Alla personer som vill stötta föreningens ändamål kan ansöka om medlemskap. Styrelsen beviljar medlemskap och medlemskapet gäller tills vidare.",
    "Medlemmar har rätt att delta i föreningens aktiviteter och årsmöte enligt stadgarna. Medlemsavgiften fastställs av årsmötet. Kontakta oss för aktuell avgift och hur du ansöker.",
  ],
  contactTitle: "Kontakt",
  contactBody:
    "Har du frågor om medlemskap, evenemang, samarbeten eller föreningen? Mejla oss på hello@sthlmpickleball.se.",
  contactEmail: "hello@sthlmpickleball.se",
  privacyTitle: "Integritet och personuppgifter",
  privacyBody:
    "Vi värnar om din integritet och behandlar personuppgifter enligt GDPR. Läs hur vi samlar in och använder personuppgifter.",
  privacyLink: "Läs vår integritetspolicy",
};

const EN: AboutCopy = {
  eyebrow: "About the club",
  title: "STHLM Pickleball Club",
  lead: "A non-profit pickleball association in Stockholm – with play, training, leagues and tournaments for members and guests.",
  aboutTitle: "The association",
  aboutParagraphs: [
    "STHLM Pickleball Club is a non-profit association with organisation number 802550-2371 and its registered seat in Stockholm. The association organises pickleball play, training, leagues and tournaments with a focus on an active and inclusive community.",
    "The association was formerly called Friends of Pickla. The name change was decided at an extra general meeting on 21 December 2026. The association is a member of the Swedish Pickleball Association, Svenska Pickleballförbundet.",
    "Our activities are built on the engagement of our members. If you want to play, help out or support the association, you are very welcome to get in touch.",
  ],
  factsTitle: "Facts",
  facts: [
    { label: "Name", value: "STHLM Pickleball Club" },
    { label: "Organisation number", value: "802550-2371" },
    { label: "Type", value: "Non-profit association" },
    { label: "Registered seat", value: "Stockholm, Sweden" },
    { label: "Federation", value: "Svenska Pickleballförbundet" },
    {
      label: "Contact",
      value: "hello@sthlmpickleball.se",
      href: "mailto:hello@sthlmpickleball.se",
    },
  ],
  boardTitle: "The board",
  boardIntro:
    "The board is elected by the annual general meeting and is responsible for the association's activities between meetings.",
  statutesTitle: "Statutes",
  statutesBody:
    "The association's statutes were adopted at an extra general meeting on 21 December 2026 and describe, among other things, the purpose, membership, annual general meeting, board and audit.",
  statutesLink: "Read the statutes (PDF, Swedish)",
  statutesNote: "The statutes are available in Swedish only.",
  membershipTitle: "Membership",
  membershipParagraphs: [
    "Anyone who wants to support the association's purpose may apply for membership. The board approves memberships and membership applies until further notice.",
    "Members may take part in the association's activities and annual general meeting in accordance with the statutes. The membership fee is set by the annual general meeting. Contact us for the current fee and how to apply.",
  ],
  contactTitle: "Contact",
  contactBody:
    "Do you have questions about membership, events, partnerships or the association? Email us at hello@sthlmpickleball.se.",
  contactEmail: "hello@sthlmpickleball.se",
  privacyTitle: "Privacy and personal data",
  privacyBody:
    "We care about your privacy and process personal data in accordance with the GDPR. Read how we collect and use personal data.",
  privacyLink: "Read our privacy policy",
};

export const ABOUT_COPY: Record<Lang, AboutCopy> = { sv: SV, en: EN };
