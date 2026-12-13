/** Public ranking only. Same formula as the league. */

const D1_WIN_WEIGHT = 1.4;
const SHRINK_MATCHES = 6;
const DIRECT_QUALIFIER_RULE_DATE = "2026-12-13";
const EXCLUDED = new Set(["Jonas O"]);
const POOL_LABELS = {
  d1: "Pool A",
  d2: "Pool B",
  group: "Pool A",
  "pool-1": "Pool A",
  "pool-2": "Pool B",
  "pool-a": "Pool A",
  "pool-b": "Pool B",
};
const POOL_ORDER = ["d1", "pool-1", "pool-a", "group", "d2", "pool-2", "pool-b"];

function poolOf(sunday, match) {
  return match.pool ?? sunday.pool ?? "group";
}

function blank(name) {
  return {
    name,
    dates: new Set(),
    wins: 0,
    losses: 0,
    pf: 0,
    pa: 0,
    weightedWins: 0,
    gamesByDate: new Map(),
  };
}

function addSide(map, sunday, names, pf, pa, won, weight, includeExcluded) {
  for (const name of names) {
    if (!includeExcluded && EXCLUDED.has(name)) continue;
    const row = map.get(name) ?? blank(name);
    row.dates.add(sunday.date);
    row.pf += pf;
    row.pa += pa;
    row.gamesByDate.set(sunday.date, (row.gamesByDate.get(sunday.date) ?? 0) + 1);
    if (won) {
      row.wins += 1;
      row.weightedWins += weight;
    } else if (pf !== pa) {
      row.losses += 1;
    }
    map.set(name, row);
  }
}

function collect(sundays, onlyPool, includeExcluded = false) {
  const map = new Map();
  for (const sunday of sundays) {
    for (const match of sunday.matches) {
      const pool = poolOf(sunday, match);
      if (onlyPool && pool !== onlyPool) continue;
      const weight = pool === "d1" ? D1_WIN_WEIGHT : 1;
      addSide(map, sunday, match.team1, match.score1, match.score2, match.score1 > match.score2, weight, includeExcluded);
      addSide(map, sunday, match.team2, match.score2, match.score1, match.score2 > match.score1, weight, includeExcluded);
    }
  }
  return map;
}

function pointRate(row) {
  const total = row.pf + row.pa;
  return total === 0 ? 0 : row.pf / total;
}

function rankingPoints(row) {
  const played = row.wins + row.losses;
  return ((row.weightedWins + SHRINK_MATCHES / 2) / (played + SHRINK_MATCHES)) * 100 + row.dates.size;
}

function compareTotals(a, b) {
  const points = rankingPoints(b) - rankingPoints(a);
  if (points !== 0) return points;
  const balls = pointRate(b) - pointRate(a);
  if (balls !== 0) return balls;
  return b.wins + b.losses - (a.wins + a.losses);
}

function compareFinish(a, b) {
  if (b.wins !== a.wins) return b.wins - a.wins;
  const balls = pointRate(b) - pointRate(a);
  if (balls !== 0) return balls;
  return b.wins + b.losses - (a.wins + a.losses);
}

function compareBox(a, b) {
  if (b.wins !== a.wins) return b.wins - a.wins;
  const diff = b.pf - b.pa - (a.pf - a.pa);
  if (diff !== 0) return diff;
  if (b.pf !== a.pf) return b.pf - a.pf;
  return a.name.localeCompare(b.name, "sv");
}

function comparePools(a, b) {
  const ai = POOL_ORDER.indexOf(a);
  const bi = POOL_ORDER.indexOf(b);
  return (ai === -1 ? POOL_ORDER.length : ai) - (bi === -1 ? POOL_ORDER.length : bi);
}

function topPool(sunday) {
  const pools = new Set();
  if (sunday.pool) pools.add(sunday.pool);
  for (const match of sunday.matches) pools.add(poolOf(sunday, match));
  return [...pools].sort(comparePools)[0] ?? "group";
}

function latestPlayedSunday(sundays) {
  return [...sundays]
    .filter((sunday) => sunday.matches.length > 0)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
}

function pct(part, whole) {
  if (whole === 0) return 0;
  return Math.round((part / whole) * 100);
}

export function poolLabel(pool) {
  return POOL_LABELS[pool] ?? pool;
}

export function rankPlayed(sundays) {
  const map = collect(sundays);
  const capByDate = new Map();
  for (const row of map.values()) {
    for (const [date, games] of row.gamesByDate) {
      capByDate.set(date, Math.max(capByDate.get(date) ?? 0, games));
    }
  }
  const matchCap = [...capByDate.values()].reduce((sum, games) => sum + games, 0);
  const players = [...map.values()].sort(compareTotals).map((row, index) => {
    const played = row.wins + row.losses;
    return {
      rank: index + 1,
      name: row.name,
      sundays: row.dates.size,
      showedUp: pct(played, matchCap),
      played,
      wins: row.wins,
      losses: row.losses,
      winPct: pct(row.wins, played),
      pointsWonPct: pct(row.pf, row.pf + row.pa),
      points: Math.round(rankingPoints(row)),
    };
  });
  return {
    players,
    sundayCount: new Set(sundays.map((sunday) => sunday.date)).size,
    playerMatchCount: players.reduce((sum, row) => sum + row.played, 0),
  };
}

export function reportSunday(sunday) {
  const pools = new Set();
  if (sunday.pool) pools.add(sunday.pool);
  for (const match of sunday.matches) pools.add(poolOf(sunday, match));
  return [...pools]
    .sort(comparePools)
    .map((pool) => ({
      pool,
      label: poolLabel(pool),
      rows: [...collect([sunday], pool, true).values()].sort(compareBox),
      matches: sunday.matches
        .filter((match) => poolOf(sunday, match) === pool)
        .map((match) => ({
          round: match.round,
          team1: match.team1,
          team2: match.team2,
          score1: match.score1,
          score2: match.score2,
        }))
        .sort((a, b) => a.round - b.round),
    }));
}

export function directQualifier(sundays) {
  const latestOverall = latestPlayedSunday(sundays);
  if (latestOverall && latestOverall.date >= DIRECT_QUALIFIER_RULE_DATE) {
    const winner = [...collect([latestOverall], topPool(latestOverall)).values()].sort(compareFinish)[0];
    return winner ? { name: winner.name, date: latestOverall.date } : null;
  }
  const dated = sundays
    .filter((sunday) => sunday.matches.some((match) => poolOf(sunday, match) === "d1"))
    .sort((a, b) => b.date.localeCompare(a.date));
  const latest = dated[0];
  if (!latest) return null;
  const winner = [...collect([latest], "d1").values()].sort(compareFinish)[0];
  if (!winner) return null;
  return { name: winner.name, date: latest.date };
}
