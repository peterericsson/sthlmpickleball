export type SeedCandidate = {
  name: string;
  sessions: number;
  sthlmRank: number | null;
  sthlmPoints: number | null;
  dupr: number | null;
};

export type SeededPlayer = {
  name: string;
  direct: boolean;
  /** Lower is higher. Null when the player has neither STHLM nor DUPR. */
  seed: number | null;
  sessions: number;
  /** min(sessions, 4) / 4. Null when the player has neither rank. */
  weight: number | null;
  /** STHLM rank among the attendees who have one. */
  sthlmRank: number | null;
  /** DUPR rank among the attendees. The field size when DUPR is missing and STHLM exists. */
  duprRank: number | null;
  duprMissing: boolean;
  sthlmPoints: number | null;
};

export type SeedPool = {
  pool: "a" | "b";
  players: SeededPlayer[];
};

type Scored = SeedCandidate & {
  seed: number | null;
  weight: number | null;
  placeSthlm: number | null;
  placeDupr: number | null;
};

function compare(a: Scored, b: Scored) {
  if (a.seed == null && b.seed == null) return a.name.localeCompare(b.name, "sv");
  if (a.seed == null) return 1;
  if (b.seed == null) return -1;
  if (a.seed !== b.seed) return a.seed - b.seed;
  const pointsA = a.sthlmPoints ?? -1;
  const pointsB = b.sthlmPoints ?? -1;
  if (pointsA !== pointsB) return pointsB - pointsA;
  const duprA = a.dupr ?? -1;
  const duprB = b.dupr ?? -1;
  if (duprA !== duprB) return duprB - duprA;
  return a.name.localeCompare(b.name, "sv");
}

/** Rank among the people who actually show up. Lower is better. */
function relativeRank(candidates: SeedCandidate[], better: (a: SeedCandidate, b: SeedCandidate) => number) {
  const ranked = [...candidates].sort(better);
  return new Map(ranked.map((candidate, index) => [candidate.name, index + 1]));
}

/**
 * Seed the people who are signed up.
 * w = min(sessions, 4) / 4. Blend STHLM rank and DUPR rank.
 * No DUPR counts as last in the group, so that share pulls the seed down.
 * No STHLM and no DUPR: unseeded, at the bottom of Pool B when the field is 16.
 * The named winner keeps a Pool A seat. If they are away, the seat is seeded.
 */
export function seedPools(candidates: SeedCandidate[], directName: string | null): SeedPool[] {
  const withSthlm = candidates.filter((candidate) => candidate.sthlmRank != null);
  const withDupr = candidates.filter((candidate) => candidate.dupr != null);
  const sthlm = relativeRank(
    withSthlm,
    (a, b) => (a.sthlmRank ?? 0) - (b.sthlmRank ?? 0) || a.name.localeCompare(b.name, "sv"),
  );
  const dupr = relativeRank(
    withDupr,
    (a, b) => (b.dupr ?? 0) - (a.dupr ?? 0) || a.name.localeCompare(b.name, "sv"),
  );
  const missingDuprRank = candidates.length;

  const scored: Scored[] = candidates.map((candidate) => {
    const placeSthlm = sthlm.get(candidate.name) ?? null;
    const placeDupr = dupr.get(candidate.name) ?? (placeSthlm != null ? missingDuprRank : null);
    const weight = placeSthlm != null || placeDupr != null ? Math.min(candidate.sessions, 4) / 4 : null;
    let seed: number | null = null;
    if (placeSthlm != null && placeDupr != null && weight != null) {
      seed = weight * placeSthlm + (1 - weight) * placeDupr;
    } else if (placeDupr != null) {
      seed = placeDupr;
    }
    return { ...candidate, seed, weight, placeSthlm, placeDupr };
  });
  scored.sort(compare);

  const poolASize = candidates.length >= 16 ? Math.floor(candidates.length / 2) : candidates.length;
  const direct = directName ? scored.find((candidate) => candidate.name === directName) : undefined;
  const alreadyIn = direct != null && scored.slice(0, poolASize).some((candidate) => candidate.name === direct.name);
  const poolA =
    direct && !alreadyIn
      ? [direct, ...scored.filter((candidate) => candidate.name !== direct.name).slice(0, poolASize - 1)].sort(compare)
      : scored.slice(0, poolASize);
  const inA = new Set(poolA.map((candidate) => candidate.name));
  const poolB = scored.filter((candidate) => !inA.has(candidate.name));

  const slot = (candidate: Scored): SeededPlayer => ({
    name: candidate.name,
    direct: candidate.name === directName,
    seed: candidate.seed,
    sessions: candidate.sessions,
    weight: candidate.weight,
    sthlmRank: candidate.placeSthlm,
    duprRank: candidate.placeDupr,
    duprMissing: candidate.dupr == null,
    sthlmPoints: candidate.sthlmPoints,
  });
  const pools: SeedPool[] = [{ pool: "a", players: poolA.map(slot) }];
  if (poolB.length) pools.push({ pool: "b", players: poolB.map(slot) });
  return pools;
}

/** Distance down to the next seed. Null on the last player, and when either number is missing. */
export function seedGaps(seeds: Array<number | null>): Array<number | null> {
  return seeds.map((seed, index) => {
    const next = seeds[index + 1];
    return seed != null && next != null ? next - seed : null;
  });
}
