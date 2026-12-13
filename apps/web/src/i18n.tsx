import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "sv" | "en";

const storageKey = "sthlm-lang";

const messages = {
  sv: {
    navHome: "Hem",
    navRanking: "Ranking",
    navResults: "Resultat",
    navAbout: "Om",
    language: "Språk",
    loading: "Laddar",
    loadFailed: "Kunde inte läsa omgångarna.",
    openMenu: "Öppna meny",
    closeMenu: "Stäng meny",
    homeBrand: "STHLM Pickleball, hem",
    homeLead:
      "Social ranking i Stockholm. Vi seedar efter ranking och DUPR så att matcherna blir jämna, och spelet roligt.",
    leagues: "Ligor",
    upcoming: "Kommande",
    latestEvents: "Senaste eventen",
    nextEvent: "Nästa tävling",
    pool: "Pool",
    finals: "Finaler",
    format: "Format",
    pools: "Pooler",
    max: "Max",
    playersCount: "{n} spelare",
    signupButton: "Anmälan till gruppen",
    registerMessenger: "Anmälan sker i STHLM Red Doubles Messenger-grupp.",
    drawLink: "Seedning och matcher",
    drawCourts: "Pool A spelar bana 5 och 6. Pool B spelar bana 7 och 8.",
    court: "Bana {n}",
    seeRanking: "Se rankingen",
    place: "Plats",
    results: "Resultat",
    notStarted: "Serien har inte startat",
    leagueMissing: "Hittar inte ligan",
    eventMissing: "Hittar inte den dagen",
    responsibleFor: "Ansvarig för {name}",
    responsible: "Ansvarig",
    notAssigned: "Inte tillsatt",
    notAssignedSentence: "Inte tillsatt.",
    rankingLead:
      "{players} spelare · {sundays} omgångar · {matches} matcher. W–L är faktiska matcher. En vinst i seedad Pool A räknas som 1,4.",
    session: "Omgång {n}",
    qualified: "Direktkvalificerad",
    qualifiedLine:
      "Vinnaren från Omgång {fromRound}, {fromDate}, är direktkvalificerad till seedad Pool A när ni är 16 spelare (Omgång {toRound}, {toDate}).",
    player: "Spelare",
    sundays: "Omgångar",
    attendance: "Närvaro",
    matches: "Matcher",
    balls: "Bollar",
    points: "Poäng",
    historyTitle: "Rankinghistorik",
    historyLead: "Efter varje söndag. Klicka på en spelare för att se hur rankingen rört sig.",
    historyAsOf: "Efter",
    historyMissing: "Hittar inte spelaren.",
    historyDebut: "Ny",
    historyPlayed: "Spelade",
    historySat: "Vilade",
    historyPlace: "Plats",
    historyMove: "Flytt",
    winPct: "Win%",
    resultWinPct: "Vinst%",
    for: "För",
    against: "Emot",
    resultsLead: "Öppna en dag för tabell och matcher.",
    round: "Runda {n}",
    poolsLabel: "Pooler",
    aboutTitle: "Om",
    about1:
      "STHLM Pickleball är en digital hybridliga i Stockholm. Den är inte knuten till en förening, och alla föreningsmedlemmar är välkomna. Hallen bestäms per event.",
    about2:
      "Varje omgång seedar vi efter STHLM-ranking och DUPR, och spelar rotating round robin så att matcherna blir jämna. Rätt motstånd, och roligt spel. Dagen bestäms per nivå och event.",
    about3: "Det här är en social ranking, inte Pickleballförbundets officiella nationella ranking. Den finns på",
    levels: "Nivåer",
    levelNow: "{name} är {level}. Den spelas nu.",
    levelOff: "{name} är {level}. Inte igång.",
    organisers: "Ansvariga",
    head: "Huvudansvarig",
    signup1: "Anmälan sker i en privat Messenger-grupp.",
    signup2: "Bara inbjudna spelare med rätt kunskapsnivå kan vara med i gruppen.",
    signup3: "Anmälan om att vara med i gruppen kan mailas till",
    eventLink: "Eventlänken delas inte utanför gruppen.",
    namesNote:
      "På sajten står namn som förnamn och initial. Rankingen räknas från poolmatcherna. Den kan räknas om när formeln ändras, utan att resultaten skrivs över.",
    pointsTitle: "Poäng",
    pointsIntro: "Varje nivå har en egen lista. Alla omgångar i den nivån slås ihop. Närvaro ger +1 per omgång.",
    pointsFormula: "poäng = ((vinster + 3) / (matcher + 6)) × 100 + omgångar",
    pointsShrink:
      "De extra 3 vinsterna och 6 matcherna drar en kort svit mot 50 %. Visade procent och poäng avrundas halvt uppåt.",
    pointsPools:
      "När ni är 16 delas ni i Pool A och Pool B. Pool A är den seedade poolen. En vinst där räknas som 1,4. Pool B, och en omgång med 4, 8 eller 12, räknas som 1. Förlust räknas som 1. En 4–3 i Pool A väger mer än en 5–2 i en vanlig omgång, och mindre än en 6–1. Ingenting tas bort när någon byter pool.",
    pointsTie: "Lika poäng: högst andel vunna bollar, sedan flest matcher.",
    poolATitle: "Pool A",
    poolBTitle: "Pool B",
    seedMissing: "Hittar inte seedningen",
    seedPrompt: "Skriv koden för att se seedningen.",
    seedCodeLabel: "Kod",
    seedOpen: "Visa",
    seedWrong: "Fel kod.",
    seedHow:
      "Seed = vikt × STHLM-rang + (1 − vikt) × DUPR-rang. Vikt = min(omgångar, 4) / 4. Lägst tal är bäst. Rangerna är bland de som är med den här omgången. Saknas DUPR räknas den rangen som sist i gruppen. Vid 16 spelare har Pool A åtta platser: den direktkvalificerade och de sju bästa seedtalen bland de andra. Resten spelar i Pool B. Inom varje pool sorteras det efter seedtal. Lika tal: högre STHLM-poäng, sedan högre DUPR, sedan namn.",
    seedSessionOne: "{n} omgång",
    seedSessionMany: "{n} omgångar",
    seedWeight: "vikt {weight}",
    seedDuprMissing: "DUPR saknas, räknas sist",
    seedNoSthlm: "STHLM saknas",
    seedUnranked: "Ingen STHLM och ingen DUPR.",
    seedTie: "Samma tal som {name}, {points} poäng mot {other}.",
    poolA:
      "Vinnaren i den senaste omgången, i den nivån, är direktkvalificerad nästa gång, om de kommer. Det gäller även en omgång med 4, 8 eller 12, som spelas som en grupp. Om vinnaren är borta ärver tvåan inte platsen. De övriga platserna seedas. Regeln gäller från 13 dec 2026.",
    seedTitle: "Seed",
    seedIntro: "Bland de som faktiskt kommer den omgången. Stockholm väger tyngre ju fler omgångar du spelat hos oss.",
    seedFormula: "w = min(omgångar, 4) / 4\nseed = w × STHLM-rang + (1 − w) × DUPR-rang",
    seedRest:
      "0 omgångar = bara DUPR. 4 eller fler = bara STHLM. Lägre seed = högre upp. Ingen STHLM och ingen DUPR går till Pool B när ni är 16, annars längst ner i gruppen.",
    seedAfter: "Matcher efter poolen, guld och tröst, räknas inte.",
    finalsNote:
      "Finaler och fritt spel sista timmen. 1:an och 2:an i respektive pool möter 3:an och 4:an. Måste en spelare åka hem flyttar vi upp 5:an, och nästa i ordningen.",
    poolsText: "Pool A vid 4, 8 eller 12 spelare. Pool A och Pool B vid 16. Pool A är den seedade.",
    priceGuest: "Ej medlem",
    priceGuestNote: "boll 10 kr + avgift Court22",
    priceMember: "Medlem Rydbo 360",
    priceMemberNote: "boll + avgift Court22",
    peterBio:
      "Har varit med och startat upp Pickleballförbundet och hjälpt till att arrangera många svenska mästerskap. Startade SPT, Swedish Pickleball Tour. Founder av Raqt App.",
  },
  en: {
    navHome: "Home",
    navRanking: "Ranking",
    navResults: "Results",
    navAbout: "About",
    language: "Language",
    loading: "Loading",
    loadFailed: "Could not load the events.",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    homeBrand: "STHLM Pickleball, home",
    homeLead:
      "Social ranking in Stockholm. We seed from ranking and DUPR so the matches are even, and the play is fun.",
    leagues: "Leagues",
    upcoming: "Upcoming",
    latestEvents: "Latest events",
    nextEvent: "Next event",
    pool: "Pool",
    finals: "Finals",
    format: "Format",
    pools: "Pools",
    max: "Max",
    playersCount: "{n} players",
    signupButton: "Join the group",
    registerMessenger: "Signup is in the STHLM Red Doubles Messenger group.",
    drawLink: "Seeding and matches",
    drawCourts: "Pool A plays court 5 and 6. Pool B plays court 7 and 8.",
    court: "Court {n}",
    seeRanking: "See the ranking",
    place: "Place",
    results: "Results",
    notStarted: "The league has not started",
    leagueMissing: "League not found",
    eventMissing: "Event not found",
    responsibleFor: "Responsible for {name}",
    responsible: "Responsible",
    notAssigned: "Not assigned",
    notAssignedSentence: "Not assigned.",
    rankingLead:
      "{players} players · {sundays} rounds · {matches} matches. W–L are actual matches. A win in the seeded Pool A counts as 1.4.",
    session: "Round {n}",
    qualified: "Directly qualified",
    qualifiedLine:
      "The winner from round {fromRound}, {fromDate}, is directly qualified for the seeded Pool A when you are 16 players (round {toRound}, {toDate}).",
    player: "Player",
    sundays: "Rounds",
    attendance: "Attendance",
    matches: "Matches",
    balls: "Balls",
    points: "Points",
    historyTitle: "Ranking history",
    historyLead: "After each Sunday. Click a player to see how the ranking moved.",
    historyAsOf: "After",
    historyMissing: "Could not find that player.",
    historyDebut: "New",
    historyPlayed: "Played",
    historySat: "Sat out",
    historyPlace: "Place",
    historyMove: "Move",
    winPct: "Win%",
    resultWinPct: "Win%",
    for: "For",
    against: "Against",
    resultsLead: "Open a day for the table and the matches.",
    round: "Round {n}",
    poolsLabel: "Pools",
    aboutTitle: "About",
    about1:
      "STHLM Pickleball is a digital hybrid league in Stockholm. It is not tied to a club, and every club member is welcome. The hall is chosen per event.",
    about2:
      "Each session we seed from the STHLM ranking and DUPR, and play rotating round robin so the matches stay even. The right opponent, and fun play. The day is set per level and event.",
    about3: "This is a social ranking, not the Swedish Pickleball Federation’s official national ranking. That one is at",
    levels: "Levels",
    levelNow: "{name} is {level}. Playing now.",
    levelOff: "{name} is {level}. Not started.",
    organisers: "Organisers",
    head: "Head",
    signup1: "Signup is in a private Messenger group.",
    signup2: "Only invited players of the right level can be in the group.",
    signup3: "Ask to join the group by emailing",
    eventLink: "The event link is not shared outside the group.",
    namesNote:
      "Names on the site are first name and initial. The ranking is calculated from the pool matches. It can be recalculated when the formula changes, without overwriting the results.",
    pointsTitle: "Points",
    pointsIntro: "Each level has its own list. Every session in that level is combined. Attendance gives +1 per session.",
    pointsFormula: "points = ((wins + 3) / (matches + 6)) × 100 + sessions",
    pointsShrink:
      "The extra 3 wins and 6 matches pull a short run toward 50%. Shown percentages and points are rounded half up.",
    pointsPools:
      "At 16 players you are split into Pool A and Pool B. Pool A is the seeded pool. A win there counts as 1.4. Pool B, and a session with 4, 8 or 12, counts as 1. A loss counts as 1. A 4–3 in Pool A weighs more than a 5–2 in an ordinary session, and less than a 6–1. Nothing is removed when someone changes pool.",
    pointsTie: "Tied points: highest share of balls won, then most matches.",
    poolATitle: "Pool A",
    poolBTitle: "Pool B",
    seedMissing: "Could not find the seed",
    seedPrompt: "Enter the code to see the seed.",
    seedCodeLabel: "Code",
    seedOpen: "Show",
    seedWrong: "Wrong code.",
    seedHow:
      "Seed = weight × STHLM rank + (1 − weight) × DUPR rank. Weight = min(sessions, 4) / 4. A lower number is better. Ranks are among the people playing this session. A missing DUPR counts as last in the group. At 16 players Pool A has eight seats: the directly qualified player and the seven best seeds among the others. The rest play in Pool B. Inside each pool the order is the seed number. Equal seeds: higher STHLM points, then higher DUPR, then name.",
    seedSessionOne: "{n} session",
    seedSessionMany: "{n} sessions",
    seedWeight: "weight {weight}",
    seedDuprMissing: "DUPR is missing, counted last",
    seedNoSthlm: "No STHLM rank",
    seedUnranked: "No STHLM and no DUPR.",
    seedTie: "Same number as {name}, {points} points against {other}.",
    poolA:
      "The winner of the latest session, in that level, is directly qualified next time, if they show up. This also applies to a 4, 8 or 12 session played as one group. If the winner is away, second place does not inherit the spot. The other places are seeded. The rule applies from 13 December 2026.",
    seedTitle: "Seed",
    seedIntro: "Among the people who actually show up that session. Stockholm weighs more the more sessions you have played with us.",
    seedFormula: "w = min(sessions, 4) / 4\nseed = w × STHLM rank + (1 − w) × DUPR rank",
    seedRest:
      "0 sessions = DUPR only. 4 or more = STHLM only. A lower seed is higher up. No STHLM and no DUPR goes to Pool B when you are 16, otherwise to the bottom of the group.",
    seedAfter: "Matches after the pool, gold and consolation, are not counted.",
    finalsNote:
      "Finals and free play in the last hour. 1st and 2nd in each pool play 3rd and 4th. If a player has to leave, 5th moves up, then the next in line.",
    poolsText: "Pool A at 4, 8 or 12 players. Pool A and Pool B at 16. Pool A is the seeded pool.",
    priceGuest: "Non-member",
    priceGuestNote: "ball 10 kr + Court22 fee",
    priceMember: "Rydbo 360 member",
    priceMemberNote: "ball + Court22 fee",
    peterBio:
      "Helped start the Swedish Pickleball Federation and has helped organise many Swedish championships. Started SPT, the Swedish Pickleball Tour. Founder of Raqt App.",
  },
} as const;

export type MessageKey = keyof (typeof messages)["sv"];

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "sv" || saved === "en") return saved;
  } catch {
    /* private mode */
  }
  const code = (navigator.language || "en").toLowerCase().split("-")[0];
  return code === "sv" ? "sv" : "en";
}

function fill(text: string, vars?: Record<string, string | number>) {
  if (!vars) return text;
  return Object.entries(vars).reduce((line, [key, value]) => line.replaceAll(`{${key}}`, String(value)), text);
}

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<I18nValue>(() => {
    return {
      lang,
      setLang(next) {
        try {
          localStorage.setItem(storageKey, next);
        } catch {
          /* private mode */
        }
        setLangState(next);
      },
      t(key, vars) {
        return fill(messages[lang][key], vars);
      },
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n outside provider");
  return value;
}

export function formatEventDate(date: string, lang: Lang) {
  const value = new Date(`${date}T12:00:00`);
  const text = new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "short",
  }).format(value);
  return text.charAt(0).toUpperCase() + text.slice(1).replace(/\.$/, "");
}

export function formatDay(date: string, lang: Lang) {
  const value = new Date(`${date}T12:00:00`);
  const text = new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    day: "numeric",
    month: "long",
  }).format(value);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatWeekday(date: string, lang: Lang) {
  const value = new Date(`${date}T12:00:00`);
  const text = new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", { weekday: "long" }).format(value);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
