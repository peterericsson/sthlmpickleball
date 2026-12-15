import { directQualifier, rankPlayed, reportSunday } from "/sthlm-pickleball-club/rank.js";

const BASE = "/sthlm-pickleball-club";
const DATA = "/sthlm/data/events.json";
const STORAGE = "sthlm-lang";
const NEXT = {
  date: "2026-12-20",
  place: "Rydbo 360, Åkersberga",
  pool: "10.00–12.00",
  finals: "12.00–13.00",
  time: "10.00–13.00",
  format: "Rotating Round Robin",
  max: "16",
  guest: "90 kr",
  member: "10 kr",
  register: "",
};
const MONTHS = {
  sv: "januari februari mars april maj juni juli augusti september oktober november december".split(" "),
  en: "January February March April May June July August September October November December".split(" "),
};
const MONTHS_SHORT = {
  sv: "jan feb mar apr maj jun jul aug sep okt nov dec".split(" "),
  en: "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "),
};
const WEEKDAYS = {
  sv: "söndag måndag tisdag onsdag torsdag fredag lördag".split(" "),
  en: "Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),
};
const RED_DOUBLES_IMAGE = "red-doubles.jpg";
const RYDBO = {
  name: "Rydbo 360",
  lines: ["Brovallsvägen 21", "184 94 Åkersberga"],
  summary: "Rydbo 360, Åkersberga",
};
const TOURNAMENTS = [
  {
    date: "2027-01-02",
    kind: "eventSingles",
    title: "Mange & Jojje's Nyårssmäll",
    time: "9.00–13.00",
    place: RYDBO,
    image: "tournament-2027-01-02.jpg",
    slots: 10,
    entrants: [
      "Johan B",
      "Magnus A",
      "Yash Revadekar",
      "Per-Axel G",
      "Mårre S",
      "Lasse T",
      "Peter F",
      "Robert S",
      "Jessi E",
    ],
  },
  {
    date: "2027-01-09",
    kind: "eventDoubles",
    title: "Mange & Jojje's Nyårssmäll",
    time: "9.00–13.00",
    place: RYDBO,
    image: "tournament-2027-01-09.jpg",
    slots: 10,
    teams: [
      ["Stewe W", "Jessi E"],
      ["Peter K", "Magnus A"],
      ["Johan B", "Peter F"],
      ["Lasse T", "Tomas T"],
      ["Robert S", "Herman S"],
      ["Suda T", "Alma T-L"],
      ["Daniel G", "Peter E"],
      ["Marcus L", "Martin H"],
      ["Igor W", "Anders E"],
      ["Erik A", "Fredrik T"],
    ],
  },
];
const COPY = {
  sv: {
    language: "Språk",
    homeBrand: "STHLM Pickleball, hem",
    navHome: "Hem",
    navAbout: "Om",
    leagues: "Ligor",
    menu: "Meny",
    openMenu: "Öppna meny",
    closeMenu: "Stäng meny",
    events: "Events",
    upcoming: "Kommande",
    past: "Tidigare",
    noPast: "Inga tidigare events.",
    viewAll: "Visa alla",
    top3: "Top 3",
    for: "För",
    against: "Emot",
    kindPlay: "Söndag",
    kindTournament: "Tävling",
    date: "Datum",
    time: "Tid",
    location: "Plats",
    eventSingles: "Singles",
    eventDoubles: "Doubles",
    freeSpot: "Ledig",
    spotsLeft:
      "{n} platser kvar. Anmäl dig i Messenger-gruppen. Betallänk skickas till anmälda spelare senare.",
    eventFull:
      "Eventet är fullt. Anmälan sker i Messenger-gruppen. Betallänk skickas till anmälda spelare senare.",
    club: "Klubb",
    about:
      "Vi spelar pickleball i Stockholm. På söndagar kör vi dubbel, nästa år startar singel, och turneringar samlas här när klubben eller en samarbetspartner arrangerar dem.",
    noEvents: "Inga kommande events.",
    redDoubles: "STHLM Red Doubles",
    redSingles: "STHLM Red Singles",
    tournaments: "Tävlingar",
    roster: "Anmälda",
    standings: "Ställning",
    noStandings: "Ingen lottning än. Pooler och slutspel visas när tävlingen är lottad.",
    spotsLeftShort: "{n} platser kvar",
    spotsLeftOne:
      "1 plats kvar. Anmäl dig i Messenger-gruppen. Betallänk skickas till anmälda spelare senare.",
    spotsLeftOneShort: "1 plats kvar",
    eventFullShort: "Fullt",
    noTournamentMatches: "Inga matcher är spelade än.",
    playing: "Pågår · ranking och resultat",
    startsNextYear: "Startar nästa år",
    ranking: "Ranking",
    results: "Resultat",
    rankingLead:
      "{players} spelare · {sundays} omgångar · {matches} matcher. W–L är faktiska matcher. En vinst i seedad Pool A räknas som 1,4.",
    resultsLead: "Öppna en dag för tabell och matcher.",
    notStarted: "Serien har inte startat.",
    noResults: "Inga resultat än.",
    loading: "Laddar",
    loadFailed: "Kunde inte läsa omgångarna.",
    missing: "Sidan finns inte",
    dayMissing: "Hittar inte den dagen",
    pool: "Pool",
    finals: "Finaler",
    format: "Format",
    max: "Max",
    playersCount: "{n} spelare",
    guest: "Icke medlem",
    member: "Medlem",
    player: "Spelare",
    rounds: "Omg",
    attendance: "Närvaro",
    matches: "Matcher",
    winPct: "Vinst%",
    balls: "Bollar",
    points: "Poäng",
    round: "Omgång {n}",
    pointsPerRound: "Poäng per omgång",
    played: "Spelad",
    missed: "Missad",
    playerMissing: "Hittar inte spelaren",
    gameRound: "Runda {n}",
    table: "Tabell",
    courts: "Pool A spelar bana 5 och 6. Pool B spelar bana 7 och 8.",
    pace: "High pace · Red 4+",
    qualified:
      "{name} vann omgång {from}, {fromDate}, och är direktkvalificerad till seedad Pool A om ni blir 16 spelare{next}.",
    qualifiedNext: ", {date}",
    aboutLead:
      "STHLM Pickleball är en hybridförening i pickleball för alla spelare, även om du tillhör en annan förening. Den finns för att skapa tävlingsinriktade sociala event.",
    aboutPlay:
      "Varje omgång är antingen rotating round robin, eller, när det är mer än en pool, seedad efter STHLM-ranking och DUPR.",
    aboutSocial:
      "Det här är en social ranking, inte Pickleballförbundets officiella nationella ranking. Den finns på",
    levels: "Nivåer",
    levelNow: "{name} är {level}. Den spelas nu.",
    levelOff: "{name} är {level}. Inte igång.",
    organiser: "Arrangör",
    organisers: "Ansvariga",
    head: "Huvudansvarig",
    notAssigned: "Inte tillsatt",
    register: "Registrera",
    registerMessenger: "Anmälan sker i STHLM Red Doubles Messenger-grupp.",
    signupTitle: "Anmälan",
    signup1: "Anmälan sker i en privat Messenger-grupp.",
    signup2: "Bara inbjudna spelare med rätt kunskapsnivå kan vara med i gruppen.",
    signup3: "Anmälan om att vara med i gruppen kan mailas till",
    eventLink: "Eventlänken delas inte utanför gruppen.",
    namesNote:
      "På sajten står namn som förnamn och initial. Rankingen räknas från poolmatcherna. Den kan räknas om när formeln ändras, utan att resultaten skrivs över.",
    pointsIntro: "Varje nivå har en egen lista. Alla omgångar i den nivån slås ihop. Närvaro ger +1 per omgång.",
    pointsFormula: "poäng = ((vinster + 3) / (matcher + 6)) × 100 + omgångar",
    pointsShrink:
      "De extra 3 vinsterna och 6 matcherna drar en kort svit mot 50 %. Visade procent och poäng avrundas halvt uppåt.",
    pointsPools:
      "När ni är 16 delas ni i Pool A och Pool B. Pool A är den seedade poolen. En vinst där räknas som 1,4. Pool B, och en omgång med 4, 8 eller 12, räknas som 1. Förlust räknas som 1. En 4–3 i Pool A väger mer än en 5–2 i en vanlig omgång, och mindre än en 6–1. Ingenting tas bort när någon byter pool.",
    pointsTie: "Lika poäng: högst andel vunna bollar, sedan flest matcher.",
    poolATitle: "Pool A",
    poolA:
      "Vinnaren i den senaste omgången, i den nivån, är direktkvalificerad nästa gång, om de kommer. Det gäller även en omgång med 4, 8 eller 12, som spelas som en grupp. Om vinnaren är borta ärver tvåan inte platsen. De övriga platserna seedas. Regeln gäller från 13 dec 2026.",
    seedTitle: "Seed",
    seedIntro: "Bland de som faktiskt kommer den omgången. Stockholm väger tyngre ju fler omgångar du spelat hos oss.",
    seedFormula: "w = min(omgångar, 4) / 4\nseed = w × STHLM-rang + (1 − w) × DUPR-rang",
    seedRest:
      "0 omgångar = bara DUPR. 4 eller fler = bara STHLM. Lägre seed = högre upp. Ingen STHLM och ingen DUPR går till Pool B när ni är 16, annars längst ner i gruppen.",
    seedAfter: "Matcher efter poolen, guld och tröst, räknas inte.",
    peterBio:
      "Har varit med och startat upp Pickleballförbundet och hjälpt till att arrangera många svenska mästerskap. Startade SPT, Swedish Pickleball Tour. Founder av Raqt App.",
  },
  en: {
    language: "Language",
    homeBrand: "STHLM Pickleball, home",
    navHome: "Home",
    navAbout: "About",
    leagues: "Leagues",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    events: "Events",
    upcoming: "Upcoming",
    past: "Past",
    noPast: "No past events.",
    viewAll: "View all",
    top3: "Top 3",
    for: "For",
    against: "Against",
    kindPlay: "Sunday",
    kindTournament: "Tournament",
    date: "Date",
    time: "Time",
    location: "Location",
    eventSingles: "Singles",
    eventDoubles: "Doubles",
    freeSpot: "Free",
    spotsLeft:
      "{n} spots left. Sign up in the Messenger group. The payment link is sent to registered players later.",
    eventFull:
      "The event is full. Sign up in the Messenger group. The payment link is sent to registered players later.",
    club: "Club",
    about:
      "We play pickleball in Stockholm. On Sundays we play doubles, singles starts next year, and tournaments are listed here when the club or a partner runs them.",
    noEvents: "No upcoming events.",
    redDoubles: "STHLM Red Doubles",
    redSingles: "STHLM Red Singles",
    tournaments: "Tournaments",
    roster: "Roster",
    standings: "Standings",
    noStandings: "No draw yet. Pools and the bracket appear once the tournament is drawn.",
    spotsLeftShort: "{n} spots left",
    spotsLeftOne:
      "1 spot left. Sign up in the Messenger group. The payment link is sent to registered players later.",
    spotsLeftOneShort: "1 spot left",
    eventFullShort: "Full",
    noTournamentMatches: "No matches played yet.",
    playing: "Playing · ranking and results",
    startsNextYear: "Starts next year",
    ranking: "Ranking",
    results: "Results",
    rankingLead:
      "{players} players · {sundays} rounds · {matches} matches. W–L are actual matches. A win in the seeded Pool A counts as 1.4.",
    resultsLead: "Open a day for the table and the matches.",
    notStarted: "The league has not started.",
    noResults: "No results yet.",
    loading: "Loading",
    loadFailed: "Could not load the rounds.",
    missing: "Page not found",
    dayMissing: "That day was not found",
    pool: "Pool",
    finals: "Finals",
    format: "Format",
    max: "Max",
    playersCount: "{n} players",
    guest: "Non-member",
    member: "Member",
    player: "Player",
    rounds: "Rounds",
    attendance: "Attendance",
    matches: "Matches",
    winPct: "Win%",
    balls: "Balls",
    points: "Points",
    round: "Round {n}",
    pointsPerRound: "Points by round",
    played: "Played",
    missed: "Missed",
    playerMissing: "Player not found",
    gameRound: "Round {n}",
    table: "Table",
    courts: "Pool A plays court 5 and 6. Pool B plays court 7 and 8.",
    pace: "High pace · Red 4+",
    qualified:
      "{name} won round {from}, {fromDate}, and is directly qualified for the seeded Pool A if you reach 16 players{next}.",
    qualifiedNext: ", {date}",
    aboutLead:
      "STHLM Pickleball is a hybrid pickleball association for all players, even if you belong to another association. It is meant to create competitive social events.",
    aboutPlay:
      "Each session is either rotating round robin, or, when there is more than one pool, seeded by STHLM ranking and DUPR.",
    aboutSocial:
      "This is a social ranking, not the Swedish Pickleball Federation’s official national ranking. That one is at",
    levels: "Levels",
    levelNow: "{name} is {level}. Playing now.",
    levelOff: "{name} is {level}. Not started.",
    organiser: "Organiser",
    organisers: "Organisers",
    head: "Head",
    notAssigned: "Not assigned",
    register: "Register",
    registerMessenger: "Signup is in the STHLM Red Doubles Messenger group.",
    signupTitle: "Signup",
    signup1: "Signup is in a private Messenger group.",
    signup2: "Only invited players of the right level can be in the group.",
    signup3: "Ask to join the group by emailing",
    eventLink: "The event link is not shared outside the group.",
    namesNote:
      "Names on the site are first name and initial. The ranking is calculated from the pool matches. It can be recalculated when the formula changes, without overwriting the results.",
    pointsIntro: "Each level has its own list. Every session in that level is combined. Attendance gives +1 per session.",
    pointsFormula: "points = ((wins + 3) / (matches + 6)) × 100 + sessions",
    pointsShrink:
      "The extra 3 wins and 6 matches pull a short run toward 50%. Shown percentages and points are rounded half up.",
    pointsPools:
      "At 16 players you are split into Pool A and Pool B. Pool A is the seeded pool. A win there counts as 1.4. Pool B, and a session with 4, 8 or 12, counts as 1. A loss counts as 1. A 4–3 in Pool A weighs more than a 5–2 in an ordinary session, and less than a 6–1. Nothing is removed when someone changes pool.",
    pointsTie: "Tied points: highest share of balls won, then most matches.",
    poolATitle: "Pool A",
    poolA:
      "The winner of the latest session, in that level, is directly qualified next time, if they show up. This also applies to a 4, 8 or 12 session played as one group. If the winner is away, second place does not inherit the spot. The other places are seeded. The rule applies from 13 December 2026.",
    seedTitle: "Seed",
    seedIntro: "Among the people who actually show up that session. Stockholm weighs more the more sessions you have played with us.",
    seedFormula: "w = min(sessions, 4) / 4\nseed = w × STHLM rank + (1 − w) × DUPR rank",
    seedRest:
      "0 sessions = DUPR only. 4 or more = STHLM only. A lower seed is higher up. No STHLM and no DUPR goes to Pool B when you are 16, otherwise to the bottom of the group.",
    seedAfter: "Matches after the pool, gold and consolation, are not counted.",
    peterBio:
      "Helped start the Swedish Pickleball Federation and has helped organise many Swedish championships. Started SPT, the Swedish Pickleball Tour. Founder of Raqt App.",
  },
};

const root = document.querySelector("#app");
let lang = localStorage.getItem(STORAGE) === "en" ? "en" : "sv";
document.documentElement.lang = lang;

function t(key, vars = {}) {
  const text = COPY[lang][key] ?? key;
  return text.replaceAll(/\{(\w+)\}/g, (_, name) => (vars[name] == null ? "" : String(vars[name])));
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function dayLabel(iso) {
  const [, month, day] = iso.split("-");
  const name = MONTHS[lang][Number(month) - 1];
  return lang === "en" ? `${name} ${Number(day)}` : `${Number(day)} ${name}`;
}

function shortMonth(iso) {
  return MONTHS_SHORT[lang][Number(iso.split("-")[1]) - 1];
}

function fullDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  const weekday = WEEKDAYS[lang][new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
  return lang === "en" ? `${weekday}, ${dayLabel(iso)}` : `${weekday} ${dayLabel(iso)}`;
}

function locationText(place) {
  if (!place) return "";
  const lines = [];
  if (place.summary) lines.push(place.summary);
  else if (place.name) lines.push(place.name);
  for (const line of place.lines ?? []) {
    if (line && !lines.some((item) => item.includes(line))) lines.push(line);
  }
  return lines.join("\n");
}

function route() {
  const path = location.pathname.replace(/\/$/, "") || "/";
  if (path === BASE) return { name: "home" };
  if (path === `${BASE}/events`) return { name: "events" };
  const eventDated = path.match(new RegExp(`^${BASE}/events/(\\d{4}-\\d{2}-\\d{2})$`));
  if (eventDated) return { name: "event", date: eventDated[1] };
  if (path === `${BASE}/leagues`) return { name: "leagues" };
  if (path === `${BASE}/tournaments`) return { name: "tournaments" };
  const tournamentDated = path.match(new RegExp(`^${BASE}/tournaments/(\\d{4}-\\d{2}-\\d{2})$`));
  if (tournamentDated) return { name: "tournament", date: tournamentDated[1] };
  if (path === `${BASE}/about`) return { name: "about" };
  if (path === `${BASE}/red-doubles`) return { name: "doubles" };
  if (path === `${BASE}/red-doubles/ranking`) return { name: "doubles-ranking" };
  if (path === `${BASE}/red-doubles/results`) return { name: "doubles-results" };
  const player = path.match(new RegExp(`^${BASE}/red-doubles/player/(.+)$`));
  if (player) return { name: "player", player: decodeURIComponent(player[1]) };
  const dated = path.match(new RegExp(`^${BASE}/red-doubles/(\\d{4}-\\d{2}-\\d{2})$`));
  if (dated) return { name: "day", date: dated[1] };
  if (path === `${BASE}/red-singles`) return { name: "singles" };
  if (path === `${BASE}/red-singles/ranking`) return { name: "singles-ranking" };
  if (path === `${BASE}/red-singles/results`) return { name: "singles-results" };
  return { name: "missing" };
}

function paint(html) {
  root.innerHTML = html;
  root.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.dataset.lang;
      if (next === lang) return;
      lang = next;
      localStorage.setItem(STORAGE, lang);
      document.documentElement.lang = lang;
      render();
    });
  });
  const menuButton = root.querySelector(".menu-button");
  const nav = root.querySelector("#site-nav");
  if (menuButton && nav) {
    const setMenu = (open) => {
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.querySelector(".sr-only").textContent = open ? t("closeMenu") : t("openMenu");
      nav.classList.toggle("is-open", open);
    };
    menuButton.addEventListener("click", () => {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });
  }
  root.querySelectorAll("[data-href]").forEach((element) => {
    const open = () => {
      location.href = element.dataset.href;
    };
    element.addEventListener("click", open);
    element.addEventListener("keydown", (event) => {
      if (event.key === "Enter") open();
    });
  });
}

function header(active) {
  const link = (id, href, label) =>
    `<a data-nav="${id}" class="${active === id ? "on" : ""}" href="${href}">${esc(label)}</a>`;
  return `<header class="site-header"><div class="header-bar">
    <a class="brand" href="${BASE}" aria-label="${esc(t("homeBrand"))}"><img src="${BASE}/brand.svg" alt=""></a>
    <nav id="site-nav" aria-label="${esc(t("menu"))}">
      ${link("home", BASE, t("navHome"))}
      ${link("events", `${BASE}/events`, t("events"))}
      ${link("leagues", `${BASE}/leagues`, t("leagues"))}
      ${link("tournaments", `${BASE}/tournaments`, t("tournaments"))}
      ${link("about", `${BASE}/about`, t("navAbout"))}
    </nav>
    <div class="header-end">
      <div class="lang-switch" role="group" aria-label="${esc(t("language"))}">
        <button type="button" data-lang="sv" aria-pressed="${lang === "sv"}">SV</button>
        <button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button>
      </div>
      <button type="button" class="menu-button" aria-expanded="false" aria-controls="site-nav">
        <span class="sr-only">${esc(t("openMenu"))}</span>
        <span class="burger" aria-hidden="true"></span>
      </button>
    </div>
  </div></header>`;
}

function view(active, body) {
  return `${header(active)}<div class="column">${body}</div>`;
}

function publicSunday(row) {
  return {
    id: row.id,
    date: row.date,
    name: row.name,
    league: row.league,
    pool: row.pool,
    place: row.place,
    players: (row.players ?? []).map((player) => ({ name: player.name, pool: player.pool })),
    matches: (row.matches ?? []).map((match) => ({
      round: match.round,
      pool: match.pool,
      team1: match.team1,
      team2: match.team2,
      score1: match.score1,
      score2: match.score2,
    })),
  };
}

async function loadRed() {
  const response = await fetch(DATA);
  if (!response.ok) throw new Error(String(response.status));
  const rows = await response.json();
  return rows
    .map(publicSunday)
    .filter((sunday) => sunday.league === "red" && sunday.matches.length > 0)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function eventArt(day, month, image) {
  if (image) {
    return `<div class="event-art has-image" aria-hidden="true"><img src="${BASE}/${esc(image)}" alt="" width="1024" height="1024" /></div>`;
  }
  return `<div class="event-art" aria-hidden="true"><span class="event-day">${esc(day)}</span><span class="event-month">${esc(month)}</span></div>`;
}

function eventCard({ href, tournament, day, month, lines, image }) {
  const art = eventArt(day, month, image);
  const copy = `<div class="event-copy">${lines
    .map((line) => `<p class="event-line">${line ? esc(line) : "&nbsp;"}</p>`)
    .join("")}</div>`;
  const body = `${art}${copy}`;
  if (!href) return `<article class="event-card${tournament ? " is-tournament" : ""}">${body}</article>`;
  return `<a class="event-card${tournament ? " is-tournament" : ""}" href="${href}">${body}</a>`;
}

function sundayCard(date) {
  return {
    href: `${BASE}/events/${date}`,
    image: RED_DOUBLES_IMAGE,
    day: String(Number(date.slice(8))),
    month: shortMonth(date),
    lines: [t("redDoubles"), `${t("kindPlay")} · ${NEXT.time}`, NEXT.place],
  };
}

function tournamentCard(event) {
  return {
    href: `${BASE}/tournaments/${event.date}`,
    tournament: true,
    image: event.image,
    day: String(Number(event.date.slice(8))),
    month: shortMonth(event.date),
    lines: [t(event.kind), event.title, `${t("kindTournament")} · ${event.time}`],
  };
}

function upcomingEvents(playedNext, compact = false, linked = false) {
  const items = [];
  if (!playedNext) items.push({ ...sundayCard(NEXT.date), href: linked ? `${BASE}/events/${NEXT.date}` : `${BASE}/red-doubles` });
  for (const event of TOURNAMENTS) items.push(tournamentCard(event));
  if (!items.length) return `<p class="empty">${esc(t("noEvents"))}</p>`;
  return `<div class="event-row${compact ? " is-compact" : ""}">${items.map(eventCard).join("")}</div>`;
}

function leagueList() {
  return `<a class="row" href="${BASE}/red-doubles"><div class="mark">RD</div><div><strong>${esc(t("redDoubles"))}</strong><span>${esc(t("playing"))}</span></div></a>
    <a class="row" href="${BASE}/red-singles"><div class="mark">RS</div><div><strong>${esc(t("redSingles"))}</strong><span>${esc(t("startsNextYear"))}</span></div></a>`;
}

function home(playedNext) {
  document.title = "STHLM Pickleball Club";
  paint(view("home", `
    <header class="hero">
      <img class="cover" src="${BASE}/feature.jpg" alt="">
      <div class="identity">
        <div class="logo"><img src="${BASE}/logo.png" alt="STHLM Pickleball"></div>
        <h1 class="name">STHLM PICKLEBALL CLUB</h1>
      </div>
    </header>
    <p class="about">${esc(t("about"))}</p>
    <section class="section" id="events">
      <div class="section-head">
        <h2>${esc(t("events"))}</h2>
        <a href="${BASE}/events">${esc(t("viewAll"))}</a>
      </div>
      ${upcomingEvents(playedNext, true)}
    </section>
    <section class="section" id="ligor">
      <div class="section-head">
        <h2>${esc(t("leagues"))}</h2>
        <a href="${BASE}/leagues">${esc(t("viewAll"))}</a>
      </div>
      ${leagueList()}
    </section>`));
}

function backLink(href, label) {
  return `<a class="back" href="${href}" aria-label="${esc(label)}"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M14.5 6.5 L9 12 L14.5 17.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`;
}

function pageHead(href, label, title) {
  return `<div class="page-head">${backLink(href, label)}<h1 class="page-title">${esc(title)}</h1></div>`;
}

function bindChoice(attribute, initial, pastHash) {
  const show = (tab) => {
    root.querySelectorAll(`[data-${attribute}]`).forEach((button) => {
      const on = button.dataset[attribute] === tab;
      button.classList.toggle("on", on);
      button.setAttribute("aria-selected", String(on));
    });
    root.querySelectorAll(`[data-${attribute}-panel]`).forEach((panel) => {
      panel.hidden = panel.dataset[`${attribute}Panel`] !== tab;
    });
  };
  show(initial);
  root.querySelectorAll(`[data-${attribute}]`).forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset[attribute];
      show(tab);
      history.replaceState(null, "", tab === "past" ? pastHash : pastHash.split("#")[0]);
    });
  });
}

function pastList(sundays) {
  if (!sundays.length) return `<p class="empty">${esc(t("noPast"))}</p>`;
  return [...sundays]
    .reverse()
    .map((sunday) => {
      const round = sundays.findIndex((item) => item.date === sunday.date) + 1;
      const place = sunday.place?.summary ?? "";
      const winners = reportSunday(sunday)
        .map((pool) => (pool.rows[0] ? `${pool.label} ${pool.rows[0].name}` : pool.label))
        .join(" · ");
      const sub = [place, winners].filter(Boolean).join(" · ");
      return `<a class="row" href="${BASE}/events/${sunday.date}"><div class="mark has-image"><img src="${BASE}/${RED_DOUBLES_IMAGE}" alt="" width="1024" height="1024" /></div><div><strong>${esc(t("round", { n: round }))} · ${esc(dayLabel(sunday.date))}</strong><span>${esc(sub)}</span></div></a>`;
    })
    .join("");
}

function eventsPage(sundays, playedNext) {
  document.title = t("events");
  const tab = location.hash === "#past" ? "past" : "upcoming";
  paint(view("events", `
    ${pageHead(BASE, t("navHome"), t("events"))}
    <div class="switch" role="tablist">
      <button type="button" data-events="upcoming" class="${tab === "upcoming" ? "on" : ""}" aria-selected="${tab === "upcoming"}">${esc(t("upcoming"))}</button>
      <button type="button" data-events="past" class="${tab === "past" ? "on" : ""}" aria-selected="${tab === "past"}">${esc(t("past"))}</button>
    </div>
    <div data-events-panel="upcoming" ${tab === "upcoming" ? "" : "hidden"}><div class="section">${upcomingEvents(playedNext, true, true)}</div></div>
    <div data-events-panel="past" ${tab === "past" ? "" : "hidden"}><div class="section">${pastList(sundays)}</div></div>`));
  bindChoice("events", tab, `${BASE}/events#past`);
}

function safeHttp(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
  } catch {
    return "";
  }
}

function detailValue(value) {
  return String(value ?? "")
    .split("\n")
    .map(esc)
    .join("<br>");
}

function detailFacts(rows) {
  return `<div class="facts">${rows
    .map(([label, value]) => `<div><b>${esc(label)}</b>${detailValue(value)}</div>`)
    .join("")}</div>`;
}

function seriesIntro() {
  return `<p class="detail-kicker">${esc(t("pace"))}</p><p class="detail-note">${esc(t("organiser"))}: Peter\u00a0E</p>`;
}

function eventDetailCard({ title, date, time, place, tournament, extra, intro, results, register, art = true, image }) {
  const resultButton = results
    ? `<a class="result-button" href="${esc(results)}">${esc(t("results"))}</a>`
    : "";
  const registerHref = safeHttp(register);
  const registerButton = registerHref
    ? `<a class="result-button register-button" href="${esc(registerHref)}" target="_blank" rel="noopener noreferrer">${esc(t("register"))}</a>`
    : "";
  const artBox = image
    ? `<div class="event-art has-image" aria-hidden="true"><img src="${BASE}/${esc(image)}" alt="" width="1024" height="1024" /></div>`
    : art
      ? `<div class="event-art${tournament ? " is-tournament" : ""}" aria-hidden="true"><span class="event-day">${esc(String(Number(date.slice(8))))}</span><span class="event-month">${esc(shortMonth(date))}</span></div>`
      : "";
  const side = artBox || resultButton || registerButton
    ? `<div class="event-side">${artBox}${resultButton}${registerButton}</div>`
    : "";
  return `<section class="event-detail${image ? " has-poster" : art ? "" : " is-plain"}">
    ${side}
    <div class="event-detail-copy">
      <h2>${esc(title)}</h2>
      ${intro ?? ""}
    </div>
    ${detailFacts([
      [t("date"), fullDate(date)],
      [t("time"), time],
      [t("location"), locationText(place)],
      ...extra,
    ])}
  </section>`;
}

function tournamentTitle(tournament) {
  return `${tournament.title} – ${t(tournament.kind)}`;
}

function entrantsLeft(tournament) {
  if (!tournament.slots) return 0;
  const taken = tournament.teams ? tournament.teams.length : (tournament.entrants ?? []).length;
  return Math.max(0, tournament.slots - taken);
}

function tournamentStatus(tournament) {
  const left = entrantsLeft(tournament);
  if (left === 0) return t("eventFull");
  return t(left === 1 ? "spotsLeftOne" : "spotsLeft", { n: left });
}

function tournamentStatusShort(tournament) {
  const left = entrantsLeft(tournament);
  if (left === 0) return t("eventFullShort");
  return t(left === 1 ? "spotsLeftOneShort" : "spotsLeftShort", { n: left });
}

function entrantRows(tournament) {
  const rows = tournament.teams
    ? tournament.teams.map((team) => team.join(" & "))
    : [...(tournament.entrants ?? [])];
  if (tournament.slots) {
    while (rows.length < tournament.slots) rows.push(null);
  }
  return `<ol class="entrants">${rows
    .map(
      (row, index) =>
        `<li><span class="n">${index + 1}</span>${row ? esc(row) : `<span class="is-free">${esc(t("freeSpot"))}</span>`}</li>`,
    )
    .join("")}</ol>`;
}

function rosterPanel(tournament) {
  return `<section class="panel">${entrantRows(tournament)}</section>`;
}

function knownPlace(summary, sundays) {
  if (!summary) return null;
  return sundays.find((sunday) => sunday.place?.summary === summary)?.place ?? { summary };
}

function eventDetail(date, sundays) {
  const sunday = sundays.find((item) => item.date === date);
  const tournament = TOURNAMENTS.find((event) => event.date === date);
  // A tournament has its own page with roster, standings and matches.
  if (!sunday && tournament) {
    location.replace(`${BASE}/tournaments/${date}`);
    return;
  }
  const isNext = date === NEXT.date && !sunday;
  if (!sunday && !isNext) {
    document.title = t("missing");
    paint(view("events", pageHead(`${BASE}/events`, t("events"), t("missing"))));
    return;
  }
  const back = sunday ? `${BASE}/events#past` : `${BASE}/events`;
  const sundayFacts = [
    [t("format"), NEXT.format],
    [t("max"), t("playersCount", { n: NEXT.max })],
    [t("guest"), NEXT.guest],
    [t("member"), NEXT.member],
  ];
  let card;
  const register = isNext ? NEXT.register : "";
  if (sunday) {
    card = eventDetailCard({
      title: t("redDoubles"),
      date,
      time: NEXT.time,
      place: sunday.place,
      extra: sundayFacts,
      image: RED_DOUBLES_IMAGE,
      intro: seriesIntro(),
      results: `${BASE}/red-doubles/${date}`,
    });
  } else {
    const place = knownPlace(NEXT.place, sundays);
    card = eventDetailCard({
      title: t("redDoubles"),
      date,
      time: NEXT.time,
      place,
      intro: seriesIntro(),
      extra: sundayFacts,
      image: RED_DOUBLES_IMAGE,
      register,
    });
  }
  document.title = dayLabel(date);
  paint(view("events", `
    ${pageHead(back, t("events"), dayLabel(date))}
    ${card}
    ${isNext ? `<section class="panel register"><p>${esc(t("registerMessenger"))}</p></section>` : ""}`));
}

function leaguesPage() {
  document.title = t("leagues");
  paint(view("leagues", `
    ${pageHead(BASE, t("navHome"), t("leagues"))}
    <div class="section">${leagueList()}</div>`));
}

function fold(title, body) {
  return `<details class="fold"><summary>${esc(title)}</summary><div class="fold-body">${body}</div></details>`;
}

function bindAboutTabs(initial) {
  const show = (tab) => {
    root.querySelectorAll("[data-about]").forEach((button) => {
      const on = button.dataset.about === tab;
      button.classList.toggle("on", on);
      button.setAttribute("aria-selected", String(on));
    });
    root.querySelectorAll("[data-about-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.aboutPanel !== tab;
    });
  };
  show(initial);
  root.querySelectorAll("[data-about]").forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.about;
      show(tab);
      history.replaceState(null, "", tab === "singles" ? `${BASE}/about#singles` : `${BASE}/about`);
    });
  });
}

function aboutPage() {
  document.title = t("navAbout");
  const tab = location.hash === "#singles" ? "singles" : "doubles";
  const levels = [
    ["Black 5+", "Expert", false],
    ["Red 4+", "High pace", true],
    ["Blue 3+", "Medium pace", false],
    ["Green 2+", "Low pace", false],
  ];
  const leads = [
    ["Black 5+", ""],
    ["Red 4+", "Peter Ericsson"],
    ["Blue 3+", ""],
    ["Green 2+", ""],
  ];
  const doubles = `
    <p class="lede">${esc(t("aboutPlay"))}</p>
    <div class="folds">
      ${fold(
        t("levels"),
        levels
          .map(([name, level, on]) => `<p>${esc(t(on ? "levelNow" : "levelOff", { name, level }))}</p>`)
          .join(""),
      )}
      ${fold(
        t("organisers"),
        `<p class="fold-role">${esc(t("head"))}</p><p class="fold-name">Peter Ericsson</p><p>${esc(t("peterBio"))}</p>${leads
          .map(
            ([name, person]) =>
              `<p class="lead-line"><strong>${esc(name)}</strong><span>${esc(person || t("notAssigned"))}</span></p>`,
          )
          .join("")}`,
      )}
      ${fold(
        t("signupTitle"),
        `<p>${esc(t("signup1"))}</p><p>${esc(t("signup2"))}</p><p>${esc(t("signup3"))} <a href="mailto:sthlm@pickleplay.se">sthlm@pickleplay.se</a>.</p><p>${esc(t("eventLink"))}</p><p>${esc(t("namesNote"))}</p>`,
      )}
      ${fold(
        t("points"),
        `<p>${esc(t("pointsIntro"))}</p><pre>${esc(t("pointsFormula"))}</pre><p>${esc(t("pointsShrink"))}</p><p>${esc(t("pointsPools"))}</p><p>${esc(t("pointsTie"))}</p>`,
      )}
      ${fold(t("poolATitle"), `<p>${esc(t("poolA"))}</p>`)}
      ${fold(
        t("seedTitle"),
        `<p>${esc(t("seedIntro"))}</p><pre>${esc(t("seedFormula"))}</pre><p>${esc(t("seedRest"))}</p><p>${esc(t("seedAfter"))}</p>`,
      )}
    </div>`;
  paint(view("about", `
    ${pageHead(BASE, t("navHome"), t("navAbout"))}
    <div class="about-intro">
      <p>${esc(t("aboutLead"))}</p>
      <p>${esc(t("aboutSocial"))} <a href="https://pickleballsweden.org">pickleballsweden.org</a>.</p>
    </div>
    <div class="switch" role="tablist">
      <button type="button" data-about="doubles" class="${tab === "doubles" ? "on" : ""}" aria-selected="${tab === "doubles"}">${esc(t("eventDoubles"))}</button>
      <button type="button" data-about="singles" class="${tab === "singles" ? "on" : ""}" aria-selected="${tab === "singles"}">${esc(t("eventSingles"))}</button>
    </div>
    <div data-about-panel="doubles" ${tab === "doubles" ? "" : "hidden"}>${doubles}</div>
    <div data-about-panel="singles" ${tab === "singles" ? "" : "hidden"}><p class="lede">${esc(t("redSingles"))}. ${esc(t("startsNextYear"))}.</p></div>`));
  bindAboutTabs(tab);
}

function pointDiff(row) {
  const n = row.pf - row.pa;
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return "0";
}

function boxWinPct(row) {
  const played = row.wins + row.losses;
  if (!played) return 0;
  return Math.round((row.wins / played) * 100);
}

function bindTabs(initial, basePath, first = "ranking") {
  const show = (tab) => {
    root.querySelectorAll("[data-tab]").forEach((button) => {
      const on = button.dataset.tab === tab;
      button.classList.toggle("on", on);
      button.setAttribute("aria-selected", String(on));
    });
    root.querySelectorAll("[data-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.panel !== tab;
    });
  };
  show(initial);
  root.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.tab;
      show(tab);
      history.replaceState(null, "", tab === first ? basePath : `${basePath}#${tab}`);
    });
  });
}

function leagueTabs(rankingBody, resultsBody, initial) {
  return tabsMarkup(
    [
      { id: "ranking", label: t("ranking"), body: rankingBody },
      { id: "results", label: t("results"), body: resultsBody },
    ],
    initial,
  );
}

function tabsMarkup(entries, initial) {
  return `<div class="switch" role="tablist">
      ${entries
        .map(
          (entry) =>
            `<button type="button" data-tab="${entry.id}" class="${initial === entry.id ? "on" : ""}" aria-selected="${initial === entry.id}">${esc(entry.label)}</button>`,
        )
        .join("")}
    </div>
    ${entries
      .map(
        (entry) =>
          `<div data-panel="${entry.id}" ${initial === entry.id ? "" : "hidden"}>${entry.body}</div>`,
      )
      .join("")}`;
}

function rankingTable(players) {
  return `<div class="table-wrap"><table><thead><tr><th>#</th><th class="name">${esc(t("player"))}</th><th class="m-hide">${esc(t("rounds"))}</th><th class="m-hide">${esc(t("attendance"))}</th><th class="m-hide">${esc(t("matches"))}</th><th>W–L</th><th class="m-hide-narrow">${esc(t("winPct"))}</th><th class="m-hide">${esc(t("balls"))}</th><th>${esc(t("points"))}</th></tr></thead><tbody>
      ${players
        .map(
          (player) =>
            `<tr class="player-row" tabindex="0" data-href="${playerHref(player.name)}"><td>${player.rank}</td><td class="name">${esc(player.name)}</td><td class="m-hide">${player.sundays}</td><td class="m-hide">${player.showedUp}%</td><td class="m-hide">${player.played}</td><td>${player.wins}–${player.losses}</td><td class="m-hide-narrow">${player.winPct}%</td><td class="m-hide">${player.pointsWonPct}%</td><td>${player.points}</td></tr>`,
        )
        .join("")}
      </tbody></table></div>`;
}

function playerHref(name) {
  return `${BASE}/red-doubles/player/${encodeURIComponent(name)}`;
}

function playedOn(sunday, name) {
  return (sunday.players ?? []).some((player) => player.name === name);
}

function shortDay(date) {
  return `${Number(date.slice(8))}/${Number(date.slice(5, 7))}`;
}

function topThree(players, empty = t("notStarted")) {
  if (players.length === 0) {
    return `<section class="panel"><h3>${esc(t("top3"))}</h3><p class="qualify">${esc(empty)}</p></section>`;
  }
  const rows = players
    .slice(0, 3)
    .map(
      (player) =>
        `<div class="podium-row"><div class="mark">${player.rank}</div><div><strong>${esc(player.name)}</strong><span>${player.wins}–${player.losses} · ${player.points} ${esc(t("points")).toLowerCase()}</span></div></div>`,
    )
    .join("");
  return `<section class="panel"><h3>${esc(t("top3"))}</h3><div class="podium">${rows}</div></section>`;
}

function resultRows(sundays) {
  return [...sundays]
    .reverse()
    .map((sunday) => {
      const round = sundays.findIndex((item) => item.date === sunday.date) + 1;
      const pools = reportSunday(sunday);
      const winners = pools
        .map((pool) => (pool.rows[0] ? `${pool.label} ${pool.rows[0].name}` : pool.label))
        .join(" · ");
      return `<a class="row" href="${BASE}/red-doubles/${sunday.date}"><div class="mark">${round}</div><div><strong>${esc(t("round", { n: round }))} · ${esc(dayLabel(sunday.date))}</strong><span>${esc(winners)}</span></div></a>`;
    })
    .join("");
}

function singles(tab) {
  document.title = t("redSingles");
  paint(view("leagues", `
    ${pageHead(`${BASE}/leagues`, t("leagues"), t("redSingles"))}
    <p class="kicker">${esc(t("startsNextYear"))}</p>
    ${topThree([], t("notStarted"))}
    ${leagueTabs(`<p class="lede">${esc(t("notStarted"))}</p>`, `<p class="lede">${esc(t("noResults"))}</p>`, tab)}`));
  bindTabs(tab, `${BASE}/red-singles`);
}

function tournamentRows() {
  return TOURNAMENTS.map(
    (event) =>
      `<a class="row" href="${BASE}/tournaments/${event.date}">${event.image ? `<div class="mark has-image"><img src="${BASE}/${esc(event.image)}" alt="" width="1024" height="1024" /></div>` : `<div class="mark">${Number(event.date.slice(8))}</div>`}<div><strong>${esc(tournamentTitle(event))}</strong><span>${esc(`${dayLabel(event.date)} · ${event.place.summary} · ${event.time} · ${tournamentStatusShort(event)}`)}</span></div></a>`,
  ).join("");
}

function tournamentsPage() {
  document.title = t("tournaments");
  paint(view("tournaments", `
    ${pageHead(BASE, t("navHome"), t("tournaments"))}
    <div class="section">${tournamentRows()}</div>`));
}

function tournamentPage(date, tab) {
  const tournament = TOURNAMENTS.find((event) => event.date === date);
  if (!tournament) {
    document.title = t("missing");
    paint(view("tournaments", pageHead(`${BASE}/tournaments`, t("tournaments"), t("missing"))));
    return;
  }
  document.title = tournamentTitle(tournament);
  paint(view("tournaments", `
    ${pageHead(`${BASE}/tournaments`, t("tournaments"), dayLabel(date))}
    ${eventDetailCard({
      title: tournamentTitle(tournament),
      date,
      time: tournament.time,
      place: tournament.place,
      tournament: true,
      extra: [],
      image: tournament.image,
      intro: `<p class="detail-note">${esc(tournamentStatus(tournament))}</p>`,
    })}
    ${tabsMarkup(
      [
        { id: "roster", label: t("roster"), body: rosterPanel(tournament) },
        { id: "standings", label: t("standings"), body: `<p class="lede">${esc(t("noStandings"))}</p>` },
        { id: "matches", label: t("matches"), body: `<p class="lede">${esc(t("noTournamentMatches"))}</p>` },
      ],
      tab,
    )}`));
  bindTabs(tab, `${BASE}/tournaments/${date}`, "roster");
}

function doubles(sundays, tab) {
  document.title = t("redDoubles");
  const ranking = rankPlayed(sundays);
  const playedNext = sundays.some((sunday) => sunday.date === NEXT.date);
  const qualifier = directQualifier(sundays);
  const latest = sundays.at(-1);
  const nextRound = sundays.length + (playedNext ? 0 : 1);
  const fromRound = latest ? sundays.findIndex((sunday) => sunday.date === qualifier?.date) + 1 : 0;
  const nextDate = playedNext ? "" : t("qualifiedNext", { date: dayLabel(NEXT.date) });
  paint(view("leagues", `
    ${pageHead(`${BASE}/leagues`, t("leagues"), t("redDoubles"))}
    <p class="kicker">${esc(t("pace"))}</p>
    <p class="lede">${esc(t("organiser"))}: Peter&nbsp;E</p>
    ${topThree(ranking.players)}
    ${
      qualifier
        ? `<p class="qualify">${esc(t("qualified", { name: qualifier.name, from: fromRound, fromDate: dayLabel(qualifier.date), to: nextRound, next: nextDate }))}</p>`
        : ""
    }
    ${leagueTabs(
      `<p class="lede">${esc(t("rankingLead", { players: ranking.players.length, sundays: ranking.sundayCount, matches: ranking.playerMatchCount }))}</p>${rankingTable(ranking.players)}`,
      `<p class="lede">${esc(t("resultsLead"))}</p>${resultRows(sundays)}`,
      tab,
    )}`));
  bindTabs(tab, `${BASE}/red-doubles`);
}

function dayPage(sundays, date) {
  const sunday = sundays.find((item) => item.date === date);
  if (!sunday) {
    document.title = t("dayMissing");
    paint(view("leagues", pageHead(`${BASE}/red-doubles#results`, t("results"), t("dayMissing"))));
    return;
  }
  const round = sundays.findIndex((item) => item.date === date) + 1;
  document.title = `${dayLabel(date)} · Red Doubles`;
  const pools = reportSunday(sunday);
  paint(view("leagues", `
    ${pageHead(`${BASE}/red-doubles#results`, t("results"), dayLabel(date))}
    <p class="kicker">${esc(t("round", { n: round }))} · Red 4+</p>
    <p class="lede">${esc(t("courts"))}</p>
    <div class="tabs" role="tablist">${pools
      .map(
        (pool, index) =>
          `<button type="button" class="${index === 0 ? "on" : ""}" data-pool="${esc(pool.pool)}">${esc(pool.label)}</button>`,
      )
      .join("")}</div>
    ${pools
      .map((pool, index) => {
        const rounds = [...new Set(pool.matches.map((match) => match.round))];
        return `<section class="pool" data-pool="${esc(pool.pool)}" ${index === 0 ? "" : "hidden"}>
          <div class="table-wrap"><table><thead><tr><th>#</th><th class="name">${esc(t("player"))}</th><th>W–L</th><th>${esc(t("winPct"))}</th><th>${esc(t("for"))}</th><th>${esc(t("against"))}</th><th>+/−</th></tr></thead><tbody>
          ${pool.rows
            .map(
              (row, rowIndex) =>
                `<tr><td>${rowIndex + 1}</td><td class="name">${esc(row.name)}</td><td>${row.wins}–${row.losses}</td><td>${boxWinPct(row)}%</td><td>${row.pf}</td><td>${row.pa}</td><td>${pointDiff(row)}</td></tr>`,
            )
            .join("")}
          </tbody></table></div>
          <h3>${esc(t("matches"))}</h3>
          ${rounds
            .map((roundNo) => {
              const games = pool.matches.filter((match) => match.round === roundNo);
              return `<h4 class="round-label">${esc(t("gameRound", { n: roundNo }))}</h4><div class="match-grid">${games
                .map((match) => {
                  const leftWin = match.score1 > match.score2;
                  const rightWin = match.score2 > match.score1;
                  return `<article class="match-card"><div class="match-side${leftWin ? " win" : ""}"><span>${esc(match.team1.join(" / "))}</span><strong>${match.score1}</strong></div><div class="match-side${rightWin ? " win" : ""}"><span>${esc(match.team2.join(" / "))}</span><strong>${match.score2}</strong></div></article>`;
                })
                .join("")}</div>`;
            })
            .join("")}
        </section>`;
      })
      .join("")}`));
  root.querySelectorAll(".tabs button").forEach((button) => {
    button.addEventListener("click", () => {
      root.querySelectorAll(".tabs button").forEach((item) => item.classList.toggle("on", item === button));
      root.querySelectorAll(".pool").forEach((panel) => {
        panel.hidden = panel.dataset.pool !== button.dataset.pool;
      });
    });
  });
}

function playerPage(sundays, name) {
  const ordered = [...sundays].sort((a, b) => a.date.localeCompare(b.date));
  const series = [];
  let previousRank = null;
  ordered.forEach((sunday, index) => {
    const snapshot = rankPlayed(ordered.slice(0, index + 1));
    const row = snapshot.players.find((player) => player.name === name);
    if (!row) return;
    series.push({
      date: sunday.date,
      round: index + 1,
      rank: row.rank,
      points: row.points,
      wins: row.wins,
      losses: row.losses,
      played: playedOn(sunday, name),
      change: previousRank == null ? null : previousRank - row.rank,
    });
    previousRank = row.rank;
  });
  document.title = name;
  if (series.length === 0) {
    paint(view("leagues", pageHead(`${BASE}/red-doubles/ranking`, t("ranking"), t("playerMissing"))));
    return;
  }
  const points = series.map((row) => row.points);
  const best = Math.max(...points);
  const worst = Math.min(...points);
  const span = Math.max(1, best - worst);
  paint(view("leagues", `
    ${pageHead(`${BASE}/red-doubles/ranking`, t("ranking"), name)}
    <p class="kicker">${esc(t("pace"))}</p>
    <section class="panel player-stats">
      <h3>${esc(t("pointsPerRound"))}</h3>
      <div class="player-chart">
        ${series
          .map((row) => {
            const height = Math.round(((row.points - worst) / span) * 82 + 18);
            return `<div class="player-bar${row.played ? "" : " is-missed"}">
              <span class="player-bar-points">${row.points}</span>
              <span class="player-bar-track"><span class="player-bar-fill" style="height:${height}%"></span></span>
              <span class="player-bar-date">${esc(shortDay(row.date))}</span>
            </div>`;
          })
          .join("")}
      </div>
      <p class="chart-key"><span class="key key-played"></span>${esc(t("played"))}<span class="key key-missed"></span>${esc(t("missed"))}</p>
    </section>
    <div class="table-wrap"><table><thead><tr><th>#</th><th>${esc(t("date"))}</th><th>${esc(t("points"))}</th><th>${esc(t("ranking"))}</th><th>W–L</th><th>${esc(t("played"))}</th></tr></thead><tbody>
      ${[...series]
        .reverse()
        .map(
          (row) =>
            `<tr><td>${row.round}</td><td>${esc(dayLabel(row.date))}</td><td>${row.points}</td><td>${row.rank}</td><td>${row.wins}–${row.losses}</td><td>${esc(row.played ? t("played") : t("missed"))}</td></tr>`,
        )
        .join("")}
      </tbody></table></div>`));
}

async function render() {
  const page = route();
  if (page.name === "home") {
    let playedNext = false;
    try {
      playedNext = (await loadRed()).some((sunday) => sunday.date === NEXT.date);
    } catch {
      playedNext = false;
    }
    if (page.name === "home") home(playedNext);
    return;
  }
  if (page.name === "events" || page.name === "event") {
    let sundays = [];
    try {
      sundays = await loadRed();
    } catch {
      sundays = [];
    }
    const playedNext = sundays.some((sunday) => sunday.date === NEXT.date);
    if (page.name === "events") eventsPage(sundays, playedNext);
    else eventDetail(page.date, sundays);
    return;
  }
  if (page.name === "leagues") {
    leaguesPage();
    return;
  }
  if (page.name === "tournaments") {
    tournamentsPage();
    return;
  }
  if (page.name === "tournament") {
    tournamentPage(page.date, location.hash === "#matches" ? "matches" : location.hash === "#standings" ? "standings" : "roster");
    return;
  }
  if (page.name === "about") {
    aboutPage();
    return;
  }
  if (page.name === "singles" || page.name === "singles-ranking" || page.name === "singles-results") {
    singles(page.name.endsWith("results") || location.hash === "#results" ? "results" : "ranking");
    return;
  }
  if (page.name === "missing") {
    document.title = t("missing");
    paint(view("", `<h1 class="page-title">${esc(t("missing"))}</h1>`));
    return;
  }
  if (page.name === "player") {
    paint(view("leagues", `<p class="status">${esc(t("loading"))}</p>`));
    try {
      playerPage(await loadRed(), page.player);
    } catch {
      paint(view("leagues", `<p class="status">${esc(t("loadFailed"))}</p>`));
    }
    return;
  }
  paint(view("leagues", `<p class="status">${esc(t("loading"))}</p>`));
  try {
    const sundays = await loadRed();
    if (page.name === "day") dayPage(sundays, page.date);
    else doubles(sundays, page.name.endsWith("results") || location.hash === "#results" ? "results" : "ranking");
  } catch {
    paint(view("leagues", `<p class="status">${esc(t("loadFailed"))}</p>`));
  }
}

render();
