import { timingSafeEqual } from "node:crypto";

/** Compare two codes without leaking the length or the characters through timing. */
export function codesMatch(given, expected) {
  const left = Buffer.from(String(given ?? ""));
  const right = Buffer.from(String(expected ?? ""));
  if (right.length === 0 || left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

/** The only fields the seed page needs. No roster outside the pools, no ratings, no full names. */
export function publicSeed(item) {
  const pools = item?.seed?.pools;
  if (!item?.date || !Array.isArray(pools) || pools.length === 0) return null;
  return {
    id: typeof item.id === "string" && item.id ? item.id : item.date,
    date: item.date,
    league: item.league,
    place: item.place
      ? {
          name: item.place.name,
          summary: item.place.summary,
          lines: Array.isArray(item.place.lines) ? item.place.lines : [],
        }
      : undefined,
    seed: {
      pools: pools.map((pool) => ({
        pool: pool.pool,
        players: (pool.players || []).map((player) => {
          const slot = {
            name: String(player.name),
            direct: Boolean(player.direct),
          };
          for (const field of ["seed", "sessions", "weight", "sthlmRank", "duprRank", "sthlmPoints"]) {
            if (typeof player[field] === "number") slot[field] = player[field];
          }
          if (player.duprMissing === true) slot.duprMissing = true;
          return slot;
        }),
      })),
    },
  };
}
