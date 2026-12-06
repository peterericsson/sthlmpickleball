import { rankSundays } from "./rank.js";
import type { RankedPlayer, Sunday } from "./types.js";

/** Ranking after one Sunday, using only matches played on or before that date. */
export type RankingSnapshot = {
  date: string;
  name: string;
  league: string;
  sundayCount: number;
  playerMatchCount: number;
  matchCap: number;
  qualified: { name: string; date: string } | null;
  players: RankedPlayer[];
};

/** One frozen table per Sunday, oldest first. */
export function rankingHistory(sundays: Sunday[]): RankingSnapshot[] {
  const ordered = [...sundays].sort((a, b) => a.date.localeCompare(b.date));
  return ordered.map((sunday, index) => {
    const ranking = rankSundays(ordered.slice(0, index + 1));
    const winner = ranking.medalists[0];
    return {
      date: sunday.date,
      name: sunday.name,
      league: sunday.league,
      sundayCount: ranking.sundayCount,
      playerMatchCount: ranking.playerMatchCount,
      matchCap: ranking.matchCap,
      qualified: winner ? { name: winner.name, date: winner.date } : null,
      players: ranking.players,
    };
  });
}
