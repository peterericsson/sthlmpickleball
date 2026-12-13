import type {
  EventPool,
  ListedMatch,
  Medalist,
  PoolBoard,
  PoolRow,
  Ranking,
  RankedPlayer,
  Sunday,
  SundayMatch,
} from "./types.js";

/** Wins in the seeded pool (stored as d1, shown as Pool A) count as 1.4. Every other pool counts as 1. */
export const D1_WIN_WEIGHT = 1.4;

/** Pretend everyone also went 3–3, so a short sample stays near 50%. */
export const SHRINK_MATCHES = 6;

/** Played, but left out of the published ranking. */
export const EXCLUDED_FROM_RANKING = ["Jonas O"] as const;

/** From this date the latest Sunday's winner qualifies, even when the Sunday was one group. */
export const DIRECT_QUALIFIER_RULE_DATE = "2026-12-13";

const excluded = new Set<string>(EXCLUDED_FROM_RANKING);

const POOL_LABELS: Record<string, string> = {
  d1: "Pool A",
  d2: "Pool B",
  group: "Pool A",
  "pool-1": "Pool A",
  "pool-2": "Pool B",
  "pool-a": "Pool A",
  "pool-b": "Pool B",
};

type Totals = {
  name: string;
  dates: Set<string>;
  wins: number;
  losses: number;
  pf: number;
  pa: number;
  weightedWins: number;
  gamesByDate: Map<string, number>;
};

function poolOf(sunday: Sunday, match: SundayMatch) {
  return match.pool ?? sunday.pool ?? "group";
}

function blank(name: string): Totals {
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

function addSide(
  map: Map<string, Totals>,
  sunday: Sunday,
  names: string[],
  pf: number,
  pa: number,
  won: boolean,
  weight: number,
  includeExcluded: boolean,
) {
  for (const name of names) {
    if (!includeExcluded && excluded.has(name)) continue;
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

function collect(sundays: Sunday[], onlyPool?: string, includeExcluded = false) {
  const map = new Map<string, Totals>();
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

function pointRate(row: { pf: number; pa: number }) {
  const total = row.pf + row.pa;
  return total === 0 ? 0 : row.pf / total;
}

function rankingPoints(row: Totals) {
  const played = row.wins + row.losses;
  return ((row.weightedWins + SHRINK_MATCHES / 2) / (played + SHRINK_MATCHES)) * 100 + row.dates.size;
}

function compareTotals(a: Totals, b: Totals) {
  const points = rankingPoints(b) - rankingPoints(a);
  if (points !== 0) return points;
  const balls = pointRate(b) - pointRate(a);
  if (balls !== 0) return balls;
  return b.wins + b.losses - (a.wins + a.losses);
}

function compareFinish(a: Totals, b: Totals) {
  if (b.wins !== a.wins) return b.wins - a.wins;
  const balls = pointRate(b) - pointRate(a);
  if (balls !== 0) return balls;
  return b.wins + b.losses - (a.wins + a.losses);
}

/** Same order as the written box scores: wins, then point difference, then points scored. */
function compareBox(a: Totals, b: Totals) {
  if (b.wins !== a.wins) return b.wins - a.wins;
  const diff = b.pf - b.pa - (a.pf - a.pa);
  if (diff !== 0) return diff;
  if (b.pf !== a.pf) return b.pf - a.pf;
  return a.name.localeCompare(b.name, "sv");
}

const POOL_ORDER = ["d1", "pool-1", "pool-a", "group", "d2", "pool-2", "pool-b"];

function comparePools(a: string, b: string) {
  const ai = POOL_ORDER.indexOf(a);
  const bi = POOL_ORDER.indexOf(b);
  return (ai === -1 ? POOL_ORDER.length : ai) - (bi === -1 ? POOL_ORDER.length : bi);
}

function roundHalfUp(n: number) {
  return Math.round(n);
}

function pct(part: number, whole: number) {
  if (whole === 0) return 0;
  return roundHalfUp((part / whole) * 100);
}

function toPoolRow(row: Totals): PoolRow {
  return {
    name: row.name,
    wins: row.wins,
    losses: row.losses,
    pf: row.pf,
    pa: row.pa,
  };
}

export function poolLabel(pool: string) {
  return POOL_LABELS[pool] ?? pool;
}

export function poolBoard(sunday: Sunday, pool: string): PoolBoard {
  const rows = [...collect([sunday], pool).values()].sort(compareFinish).map(toPoolRow);
  return {
    date: sunday.date,
    name: sunday.name,
    pool,
    label: poolLabel(pool),
    rows,
  };
}

export function sundayReport(sunday: Sunday): EventPool[] {
  const pools = new Set<string>();
  if (sunday.pool) pools.add(sunday.pool);
  for (const match of sunday.matches) pools.add(poolOf(sunday, match));
  return [...pools].sort(comparePools).map((pool) => {
    const rows = [...collect([sunday], pool, true).values()].sort(compareBox).map(toPoolRow);
    const matches: ListedMatch[] = sunday.matches
      .filter((match) => poolOf(sunday, match) === pool)
      .map((match) => ({
        round: match.round,
        team1: match.team1,
        team2: match.team2,
        score1: match.score1,
        score2: match.score2,
      }))
      .sort((a, b) => a.round - b.round);
    return {
      date: sunday.date,
      name: sunday.name,
      pool,
      label: poolLabel(pool),
      rows,
      matches,
    };
  });
}

export function boardsForSunday(sunday: Sunday): PoolBoard[] {
  const pools = new Set<string>();
  if (sunday.pool) pools.add(sunday.pool);
  for (const match of sunday.matches) pools.add(poolOf(sunday, match));
  return [...pools].map((pool) => poolBoard(sunday, pool));
}

function topPool(sunday: Sunday) {
  const pools = new Set<string>();
  if (sunday.pool) pools.add(sunday.pool);
  for (const match of sunday.matches) pools.add(poolOf(sunday, match));
  return [...pools].sort(comparePools)[0] ?? "group";
}

function latestPlayedSunday(sundays: Sunday[]) {
  return [...sundays]
    .filter((sunday) => sunday.matches.length > 0)
    .sort((a, b) => b.date.localeCompare(a.date))[0];
}

export function d1Medalists(sundays: Sunday[]): Medalist[] {
  const latestOverall = latestPlayedSunday(sundays);
  if (latestOverall && latestOverall.date >= DIRECT_QUALIFIER_RULE_DATE) {
    const winner = poolBoard(latestOverall, topPool(latestOverall)).rows[0];
    return winner ? [{ place: 1, name: winner.name, date: latestOverall.date }] : [];
  }
  const dated = sundays
    .filter((sunday) => sunday.matches.some((match) => poolOf(sunday, match) === "d1"))
    .sort((a, b) => b.date.localeCompare(a.date));
  const latest = dated[0];
  if (!latest) return [];
  const winner = poolBoard(latest, "d1").rows[0];
  if (!winner) return [];
  return [{ place: 1, name: winner.name, date: latest.date }];
}

export function rankSundays(sundays: Sunday[]): Ranking {
  const map = collect(sundays);
  const capByDate = new Map<string, number>();
  for (const row of map.values()) {
    for (const [date, games] of row.gamesByDate) {
      capByDate.set(date, Math.max(capByDate.get(date) ?? 0, games));
    }
  }
  const matchCap = [...capByDate.values()].reduce((sum, games) => sum + games, 0);
  const players: RankedPlayer[] = [...map.values()].sort(compareTotals).map((row, index) => {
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
      points: roundHalfUp(rankingPoints(row)),
    };
  });
  const playerMatchCount = players.reduce((sum, row) => sum + row.played, 0);
  return {
    players,
    medalists: d1Medalists(sundays),
    sundayCount: new Set(sundays.map((sunday) => sunday.date)).size,
    playerMatchCount,
    matchCap,
  };
}
