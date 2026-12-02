import { sundayReport, type EventPool } from "@sthlm/ranking";
import type { StoredSunday } from "./data";
import { leagues } from "./leagues";

export function leagueName(id: string) {
  return leagues.find((league) => league.id === id)?.name ?? id;
}

export function eventPlace(sunday: StoredSunday) {
  return sunday.place ?? leagues.find((league) => league.id === sunday.league)?.place;
}

/** Played sessions in date order. 15 Nov 2026 is round 10, so 8 Nov is round 9. */
export function sessionNumber(sundays: StoredSunday[], league: string, date: string) {
  const dates = sundays
    .filter((sunday) => sunday.league === league)
    .map((sunday) => sunday.date)
    .sort();
  const index = dates.indexOf(date);
  if (index >= 0) return index + 1;
  return dates.filter((item) => item < date).length + 1;
}

export function winnerLine(pools: EventPool[]) {
  return pools
    .map((pool) => {
      const winner = pool.rows[0]?.name;
      if (!winner) return pool.label;
      return pools.length > 1 ? `${pool.label} ${winner}` : winner;
    })
    .join(" · ");
}

export function buildEvents(sundays: StoredSunday[]) {
  return [...sundays].reverse().map((sunday) => ({
    sunday,
    pools: sundayReport(sunday),
  }));
}

export type ListedEvent = ReturnType<typeof buildEvents>[number];
