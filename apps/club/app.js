import { directQualifier, rankPlayed, reportSunday } from "/sthlm-pickleball-club/rank.js";

const BASE = "/sthlm-pickleball-club";
const DATA = "/sthlm/data/events.json";
const NEXT = {
  date: "2026-12-13",
  place: "Rydbo 360, Åkersberga",
  pool: "10.00–12.00",
  finals: "12.00–13.00",
  format: "Rotating Round Robin",
  max: "16 spelare",
  guest: "90 kr",
  member: "10 kr",
};
const MONTHS = "januari februari mars april maj juni juli augusti september oktober november december".split(" ");

const root = document.querySelector("#app");

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function dayLabel(iso) {
  const [, month, day] = iso.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]}`;
}

function route() {
  const path = location.pathname.replace(/\/$/, "") || "/";
  if (path === BASE) return { name: "home" };
  if (path === `${BASE}/red-doubles`) return { name: "league" };
  const dated = path.match(new RegExp(`^${BASE}/red-doubles/(\\d{4}-\\d{2}-\\d{2})$`));
  if (dated) return { name: "day", date: dated[1] };
  if (path === `${BASE}/red-singles`) return { name: "soon", title: "STHLM Red Singles", body: "Startar nästa år." };
  if (path === `${BASE}/turneringar`) return { name: "soon", title: "Turneringar", body: "Kommande. Inga tävlingar är publicerade än." };
  return { name: "missing" };
}

function nav(current) {
  const items = [
    ["home", "Klubb", BASE],
    ["events", "Events", `${BASE}#events`],
    ["ligor", "Ligor", `${BASE}#ligor`],
    ["turneringar", "Turneringar", `${BASE}#turneringar`],
  ];
  return `<nav class="dock" aria-label="Klubb"><div class="pill">${items
    .map(([id, label, href]) => `<a class="${current === id ? "on" : ""}" href="${href}">${label}</a>`)
    .join("")}</div></nav>`;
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

function home() {
  document.title = "STHLM Pickleball Club";
  root.innerHTML = `
    ${nav("home")}
    <header class="hero">
      <div class="cover"><span class="flag">Platshållare</span></div>
      <div class="logo"><img src="${BASE}/logo.svg" alt="Casper Play"></div>
    </header>
    <h1 class="name">STHLM PICKLEBALL CLUB</h1>
    <p class="about">Vi spelar pickleball i Stockholm. På söndagar kör vi dubbel, nästa år startar singel, och turneringar samlas här när klubben eller en samarbetspartner arrangerar dem.</p>
    <p class="note">Platshållare. Om-text och omslag byts när klubben skickar egna. Logotypen är appens.</p>
    <section class="section" id="events">
      <h2>Events</h2>
      <div class="event-row">
        <a class="event-card" href="${BASE}/red-doubles">
          <div class="event-art">Red Doubles</div>
          <p class="event-title">STHLM Red Doubles</p>
          <p class="event-when">${esc(dayLabel(NEXT.date))} · ${esc(NEXT.place)}</p>
        </a>
        <a class="event-card is-soon" href="${BASE}/turneringar">
          <div class="event-art">Kommande</div>
          <p class="event-title">Turneringar</p>
          <p class="event-when">Inga datum än</p>
        </a>
      </div>
    </section>
    <section class="section" id="ligor">
      <h2>Ligor</h2>
      <a class="row" href="${BASE}/red-doubles">
        <div class="mark">RD</div>
        <div><strong>STHLM Red Doubles</strong><span>Pågår · ranking och resultat</span></div>
      </a>
      <div class="row">
        <div class="mark">RS</div>
        <div><strong>STHLM Red Singles</strong><span>Kommande · startar nästa år</span></div>
      </div>
    </section>
    <section class="section" id="turneringar">
      <h2>Turneringar</h2>
      <div class="row">
        <div class="mark">T</div>
        <div><strong>STHLM Tournaments</strong><span>Kommande · inga tävlingar publicerade</span></div>
      </div>
    </section>`;
}

function league(sundays) {
  document.title = "STHLM Red Doubles";
  const ranking = rankPlayed(sundays);
  const playedNext = sundays.some((sunday) => sunday.date === NEXT.date);
  const qualifier = directQualifier(sundays);
  const latest = sundays.at(-1);
  const nextRound = sundays.length + (playedNext ? 0 : 1);
  const fromRound = latest ? sundays.findIndex((sunday) => sunday.date === qualifier?.date) + 1 : 0;
  const head = `
    ${nav("ligor")}
    <a class="back" href="${BASE}">Klubb</a>
    <p class="kicker">High pace · Red 4+</p>
    <h1 class="page-title">STHLM Red Doubles</h1>
    <p class="lede">${esc(NEXT.place)}. Ansvarig: Peter E.</p>
    ${
      playedNext
        ? ""
        : `<section class="panel"><h3>Nästa omgång · ${esc(dayLabel(NEXT.date))}</h3><div class="facts"><div><b>Pool</b>${esc(NEXT.pool)}</div><div><b>Finaler</b>${esc(NEXT.finals)}</div><div><b>Format</b>${esc(NEXT.format)}</div><div><b>Max</b>${esc(NEXT.max)}</div><div><b>Icke medlem</b>${esc(NEXT.guest)}</div><div><b>Medlem</b>${esc(NEXT.member)}</div></div></section>`
    }
    ${
      qualifier
        ? `<p class="qualify">${esc(qualifier.name)} vann omgång ${fromRound}, ${esc(dayLabel(qualifier.date))}, och är direktkvalificerad till omgång ${nextRound}${playedNext ? "" : `, ${esc(dayLabel(NEXT.date))}`}.</p>`
        : ""
    }
    <section class="section"><h2>Ranking</h2>
      <p class="lede">${ranking.players.length} spelare · ${ranking.sundayCount} omgångar · ${ranking.playerMatchCount} matcher. W–L är faktiska matcher. En vinst i seedad Pool A räknas som 1,4.</p>
      <div class="table-wrap"><table><thead><tr><th>#</th><th class="name">Spelare</th><th>Omg</th><th>Närvaro</th><th>Matcher</th><th>W–L</th><th>Vinst%</th><th>Bollar</th><th>Poäng</th></tr></thead><tbody>
      ${ranking.players
        .map(
          (player) =>
            `<tr><td>${player.rank}</td><td class="name">${esc(player.name)}</td><td>${player.sundays}</td><td>${player.showedUp}%</td><td>${player.played}</td><td>${player.wins}–${player.losses}</td><td>${player.winPct}%</td><td>${player.pointsWonPct}%</td><td>${player.points}</td></tr>`,
        )
        .join("")}
      </tbody></table></div></section>
      <section class="section"><h2>Resultat</h2><p class="lede">Öppna en dag för tabell och matcher.</p>`;
  const rows = [...sundays]
    .reverse()
    .map((sunday) => {
      const round = sundays.findIndex((item) => item.date === sunday.date) + 1;
      const pools = reportSunday(sunday);
      const winners = pools
        .map((pool) => (pool.rows[0] ? `${pool.label} ${pool.rows[0].name}` : pool.label))
        .join(" · ");
      return `<a class="row" href="${BASE}/red-doubles/${sunday.date}"><div class="mark">${round}</div><div><strong>Omgång ${round} · ${esc(dayLabel(sunday.date))}</strong><span>${esc(winners)}</span></div></a>`;
    })
    .join("");
  root.innerHTML = `${head}${rows}</section>`;
}

function dayPage(sundays, date) {
  const sunday = sundays.find((item) => item.date === date);
  if (!sunday) {
    root.innerHTML = `${nav("ligor")}<a class="back" href="${BASE}/red-doubles">Red Doubles</a><h1 class="page-title">Hittar inte den dagen</h1>`;
    return;
  }
  document.title = `${dayLabel(date)} · Red Doubles`;
  const round = sundays.findIndex((item) => item.date === date) + 1;
  const pools = reportSunday(sunday);
  const names = (pool) =>
    sunday.players.filter((player) => (player.pool ?? "group") === pool).map((player) => player.name);
  root.innerHTML = `
    ${nav("ligor")}
    <a class="back" href="${BASE}/red-doubles">Red Doubles</a>
    <p class="kicker">Omgång ${round} · Red 4+</p>
    <h1 class="page-title">${esc(dayLabel(date))}</h1>
    <p class="lede">Pool A spelar bana 5 och 6. Pool B spelar bana 7 och 8.</p>
    <div class="tabs" role="tablist">${pools
      .map(
        (pool, index) =>
          `<button type="button" class="${index === 0 ? "on" : ""}" data-pool="${esc(pool.pool)}">${esc(pool.label)}</button>`,
      )
      .join("")}</div>
    ${pools
      .map((pool, index) => {
        const roster = names(pool.pool);
        const rounds = [...new Set(pool.matches.map((match) => match.round))];
        return `<section class="panel pool" data-pool="${esc(pool.pool)}" ${index === 0 ? "" : "hidden"}>
          <h3>${esc(pool.label)}</h3>
          <ol class="names">${roster.map((name, i) => `<li><span>${i + 1}</span>${esc(name)}</li>`).join("")}</ol>
          ${rounds
            .map((roundNo) => {
              const games = pool.matches.filter((match) => match.round === roundNo);
              return `<h3 style="margin-top:16px">Runda ${roundNo}</h3>${games
                .map(
                  (match) =>
                    `<div class="match"><span class="score">${match.score1}–${match.score2}</span><div>${esc(match.team1.join(" / "))}</div><div>${esc(match.team2.join(" / "))}</div></div>`,
                )
                .join("")}`;
            })
            .join("")}
          <h3 style="margin-top:16px">Tabell</h3>
          ${pool.rows
            .map((row) => `<div class="match">${esc(row.name)} <span class="score">${row.wins}–${row.losses}</span></div>`)
            .join("")}
        </section>`;
      })
      .join("")}`;
  root.querySelectorAll(".tabs button").forEach((button) => {
    button.addEventListener("click", () => {
      root.querySelectorAll(".tabs button").forEach((item) => item.classList.toggle("on", item === button));
      root.querySelectorAll(".pool").forEach((panel) => {
        panel.hidden = panel.dataset.pool !== button.dataset.pool;
      });
    });
  });
}

function soon(page) {
  document.title = page.title;
  root.innerHTML = `${nav(page.title === "Turneringar" ? "turneringar" : "ligor")}<a class="back" href="${BASE}">Klubb</a><h1 class="page-title">${esc(page.title)}</h1><p class="lede">${esc(page.body)}</p>`;
}

async function render() {
  const page = route();
  if (page.name === "home") {
    home();
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
    return;
  }
  if (page.name === "soon") {
    soon(page);
    return;
  }
  if (page.name === "missing") {
    root.innerHTML = `${nav("home")}<h1 class="page-title">Sidan finns inte</h1>`;
    return;
  }
  root.innerHTML = `<p class="status">Laddar</p>`;
  try {
    const sundays = await loadRed();
    if (page.name === "league") league(sundays);
    else dayPage(sundays, page.date);
  } catch {
    root.innerHTML = `${nav("ligor")}<p class="status">Kunde inte läsa omgångarna.</p>`;
  }
}

render();
