import type { Lang } from "../i18n";

type LocalizedText = Record<Lang, string>;

export type PublicDocument = {
  title: LocalizedText;
  date: string;
  description: LocalizedText;
  file: string;
};

export type DocumentGroup = {
  id: string;
  title: LocalizedText;
  intro?: LocalizedText;
  documents: PublicDocument[];
  empty?: LocalizedText;
};

export const DOCUMENT_GROUPS: DocumentGroup[] = [
  {
    id: "stadgar",
    title: { sv: "Stadgar", en: "Statutes" },
    documents: [
      {
        title: {
          sv: "Stadgar för STHLM Pickleball Club",
          en: "Statutes of STHLM Pickleball Club",
        },
        date: "2026-12-21",
        description: {
          sv: "Antagna på extra föreningsstämma 21 december 2026. Ersätter stadgarna från 5 januari 2025.",
          en: "Adopted at the extra general meeting on 21 December 2026. Replaces the statutes from 5 January 2025.",
        },
        file: "dokument/stadgar-sthlm-pickleball-club.pdf",
      },
    ],
  },
  {
    id: "meetings",
    title: {
      sv: "Årsmöten och föreningsstämmor",
      en: "Annual and general meetings",
    },
    intro: {
      sv: "Protokoll från årsmöten och extra föreningsstämmor.",
      en: "Minutes from annual general meetings and extra general meetings.",
    },
    documents: [
      {
        title: {
          sv: "Protokoll – extra föreningsstämma",
          en: "Minutes – extra general meeting",
        },
        date: "2026-12-21",
        description: {
          sv: "Undertecknat protokoll med namnbyte till STHLM Pickleball Club, nya stadgar och tilläggsval till styrelsen.",
          en: "Signed minutes covering the name change to STHLM Pickleball Club, new statutes and additional board elections.",
        },
        file: "dokument/protokoll-extra-foreningsstamma-2026-12-21.pdf",
      },
    ],
  },
  {
    id: "board",
    title: { sv: "Styrelsemöten", en: "Board meetings" },
    intro: {
      sv: "Protokoll från styrelsens sammanträden publiceras här.",
      en: "Minutes from board meetings are published here.",
    },
    documents: [],
    empty: {
      sv: "Inga styrelseprotokoll publicerade än.",
      en: "No board meeting minutes published yet.",
    },
  },
];
