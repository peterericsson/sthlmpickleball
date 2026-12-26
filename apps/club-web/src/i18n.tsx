import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "sv" | "en";

const STRINGS: Record<string, { sv: string; en: string }> = {
  home: { sv: "Hem", en: "Home" },
  leagues: { sv: "Ligor", en: "Leagues" },
  allLeaguePlays: { sv: "Alla ligaspel", en: "All league plays" },
  noLeaguePlays: { sv: "Inga ligaspel publicerade än.", en: "No league plays published yet." },
  noLeagues: { sv: "Inga ligor publicerade än.", en: "No leagues published yet." },
  noLeagueRanking: { sv: "Ingen ranking än.", en: "No ranking yet." },
  leagueRanking: { sv: "Ranking", en: "Ranking" },
  leagueDaysTab: { sv: "Ligaomgångar", en: "League days" },
  leagueRankingNote: { sv: "D1-vinster väger 1,4. Rankingpoäng = ((viktade vinster + 3) / (matcher + 6)) × 100 + dagar.", en: "D1 wins count 1.4. Ranking points = ((weighted wins + 3) / (matches + 6)) × 100 + days." },
  playerColumn: { sv: "Spelare", en: "Player" },
  daysColumn: { sv: "Dagar", en: "Days" },
  winPctColumn: { sv: "Vinst %", en: "Win %" },
  pointsColumn: { sv: "Poäng", en: "Points" },
  close: { sv: "Stäng", en: "Close" },
  rankLabel: { sv: "Plats", en: "Rank" },
  leaguePlayerProgress: { sv: "Rankingutveckling", en: "Ranking progress" },
  leaguePlayerProgressHint: { sv: "Från första ligadagen till nu", en: "From the first league day to now" },
  leaguePlayerStart: { sv: "Första ligadagen", en: "First league day" },
  leaguePlayerNow: { sv: "Nu", en: "Now" },
  leaguePlayerNoHistory: { sv: "Ingen rankinghistorik än.", en: "No ranking history yet." },
  leagueDays: { sv: "ligaomgångar", en: "league days" },
  leaguePlays: { sv: "ligaspel", en: "league plays" },
  season: { sv: "Säsong", en: "Season" },
  active: { sv: "Aktiv", en: "Active" },
  inactive: { sv: "Inaktiv", en: "Inactive" },
  viewLeague: { sv: "Visa liga", en: "View league" },
  backLeagues: { sv: "Alla ligor", en: "All leagues" },
  tournament: { sv: "Turnering", en: "Tournament" },
  eventKindLeague: { sv: "Liga", en: "League" },
  eventKindSocial: { sv: "Socialt", en: "Social" },
  eventKindClubNight: { sv: "Klubbkväll", en: "Club night" },
  singlesLabel: { sv: "Singel", en: "Singles" },
  doublesLabel: { sv: "Dubbel", en: "Doubles" },
  allFilter: { sv: "Alla", en: "All" },
  tournamentsFilter: { sv: "Turneringar", en: "Tournaments" },
  leagueDaysFilter: { sv: "Ligadagar", en: "League days" },
  socialFilter: { sv: "Socialt", en: "Social" },
  noParticipants: { sv: "Inga deltagare tillagda än.", en: "No participants added yet." },
  events: { sv: "Event", en: "Events" },
  liveNow: { sv: "Pågår nu", en: "Live now" },
  viewEvent: { sv: "Visa event", en: "View event" },
  viewPlay: { sv: "Öppna spel", en: "Open play" },
  viewTv: { sv: "TV-läge", en: "TV mode" },
  allEvents: { sv: "Alla event", en: "All events" },
  noEvents: { sv: "Inga publicerade event än.", en: "No published events yet." },
  backHome: { sv: "Till klubben", en: "Club home" },
  backEvents: { sv: "Alla event", en: "All events" },
  backPlay: { sv: "Till spelet", en: "Back to play" },
  clubAbout: { sv: "Om klubben", en: "About the club" },
  aboutShort: { sv: "Om", en: "About" },
  privacy: { sv: "Integritet", en: "Privacy" },
  documents: { sv: "Dokument", en: "Documents" },
  documentsShort: { sv: "Dok.", en: "Docs" },
  upcomingEvents: { sv: "Kommande och aktuella event", en: "Upcoming and current events" },
  players: { sv: "Spelare", en: "Players" },
  teams: { sv: "Lag", en: "Teams" },
  roster: { sv: "Deltagare", en: "Entrants" },
  format: { sv: "Format", en: "Format" },
  status: { sv: "Status", en: "Status" },
  live: { sv: "Live", en: "Live" },
  finished: { sv: "Avslutat", en: "Finished" },
  setup: { sv: "Inte startat", en: "Not started" },
  cancelled: { sv: "Inställt", en: "Cancelled" },
  upcoming: { sv: "Kommande", en: "Upcoming" },
  past: { sv: "Tidigare", en: "Past" },
  poolPlay: { sv: "Gruppspel", en: "Pool play" },
  playoffs: { sv: "Slutspel", en: "Playoffs" },
  standings: { sv: "Tabell", en: "Standings" },
  matches: { sv: "Matcher", en: "Matches" },
  round: { sv: "Omgång", en: "Round" },
  court: { sv: "Bana", en: "Court" },
  playName: { sv: "Spel", en: "Play" },
  eventName: { sv: "Event", en: "Event" },
  date: { sv: "Datum", en: "Date" },
  place: { sv: "Plats", en: "Place" },
  description: { sv: "Beskrivning", en: "Description" },
  noPlay: { sv: "Inget spel är publicerat för det här eventet än.", en: "No play is published for this event yet." },
  noPlayoff: { sv: "Slutspelet har inte startat än.", en: "The playoff has not started yet." },
  noStandings: { sv: "Ingen tabell än.", en: "No standings yet." },
  noMatches: { sv: "Inga matcher i den här omgången.", en: "No matches in this round." },
  upcomingRound: { sv: "Nästa", en: "Upcoming" },
  noMoreRounds: { sv: "Inga fler omgångar", en: "No more rounds" },
  roundComplete: { sv: "Klar", en: "Complete" },
  roundOpen: { sv: "Öppen", en: "Open" },
  matchOpen: { sv: "Pågår", en: "Playing" },
  matchPending: { sv: "Väntar", en: "Pending" },
  quarterfinal: { sv: "Kvartsfinal", en: "Quarterfinals" },
  semifinal: { sv: "Semifinal", en: "Semifinals" },
  final: { sv: "Final", en: "Finals" },
  bronze: { sv: "Bronsmatch", en: "Bronze match" },
  medalists: { sv: "Medaljörer", en: "Medalists" },
  gold: { sv: "Guld", en: "Gold" },
  silver: { sv: "Silver", en: "Silver" },
  bronzePlace: { sv: "Brons", en: "Bronze" },
  winnerOf: { sv: "Vinnare av", en: "Winner of" },
  loserOf: { sv: "Förlorare av", en: "Loser of" },
  tableRank: { sv: "#", en: "#" },
  tableTeam: { sv: "Lag / spelare", en: "Team / player" },
  tableRecord: { sv: "V–O–F", en: "W–D–L" },
  tableDiff: { sv: "+/-", en: "+/-" },
  tablePw: { sv: "PW", en: "PW" },
  tablePl: { sv: "PL", en: "PL" },
  tablePts: { sv: "PTS", en: "PTS" },
  updated: { sv: "Uppdaterad", en: "Updated" },
  hiddenLinkTitle: { sv: "Länken kunde inte öppnas", en: "This link could not be opened" },
  hiddenLinkBody: { sv: "Den här klubbsidan är inte publicerad eller så saknas en giltig nyckel.", en: "This club page is not published or the access key is missing." },
  loading: { sv: "Laddar…", en: "Loading…" },
  openMatches: { sv: "Aktuella matcher", en: "Current matches" },
  nextUp: { sv: "Näst på tur", en: "Up next" },
  allPools: { sv: "Alla grupper", en: "All pools" },
  pool: { sv: "Grupp", en: "Pool" },
  tvPaused: { sv: "TV-läge pausat", en: "TV mode paused" },
  retry: { sv: "Försök igen", en: "Retry" },
  notFound: { sv: "Sidan hittades inte", en: "Page not found" },
  installTitle: { sv: "Lägg till på hemskärmen", en: "Add to Home Screen" },
  installBody: {
    sv: "Snabb åtkomst till event och resultat direkt från hemskärmen.",
    en: "Quick access to events and results right from your home screen.",
  },
  installAdd: { sv: "Lägg till", en: "Add" },
  installHow: { sv: "Visa hur", en: "Show me how" },
  installSheetLead: {
    sv: "Så lägger du till STHLM Pickleball på hemskärmen:",
    en: "Here’s how to add STHLM Pickleball to your home screen:",
  },
  installIosBrowserNote: {
    sv: "Öppna sidan i Safari om du inte ser Dela-knappen.",
    en: "If you don’t see the Share button, open this page in Safari.",
  },
  installIosStep1: { sv: "Tryck på Dela-knappen.", en: "Tap the Share button." },
  installIosStep2: {
    sv: "Välj ”Lägg till på hemskärmen”.",
    en: "Choose “Add to Home Screen”.",
  },
  installIosStep3: { sv: "Tryck på ”Lägg till”.", en: "Tap “Add”." },
  installAndroidMenu: {
    sv: "Öppna meny (⋮) och välj ”Lägg till på hemskärmen” eller ”Installera app”.",
    en: "Open the menu (⋮) and choose “Add to Home screen” or “Install app”.",
  },
};

type I18nValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: (key: keyof typeof STRINGS) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const stored = window.localStorage.getItem("sthlm-club-lang");
      if (stored === "en" || stored === "sv") return stored;
    } catch {
      // ignore
    }
    return "sv";
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem("sthlm-club-lang", lang);
    } catch {
      // ignore
    }
  }, [lang]);
  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang: setLangState,
      t: (key) => STRINGS[key]?.[lang] ?? String(key),
    }),
    [lang],
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error("useI18n outside provider");
  }
  return value;
}
