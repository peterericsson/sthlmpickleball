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
};

export type SeedPool = {
  pool: "a" | "b";
  players: SeededPlayer[];
};

type Scored = SeedCandidate & { seed: number | null };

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
    const sthlmRank = sthlm.get(candidate.name) ?? null;
    const duprRank = dupr.get(candidate.name) ?? (sthlmRank != null ? missingDuprRank : null);
    let seed: number | null = null;
    if (sthlmRank != null && duprRank != null) {
      const weight = Math.min(candidate.sessions, 4) / 4;
      seed = weight * sthlmRank + (1 - weight) * duprRank;
    } else if (duprRank != null) {
      seed = duprRank;
    }
    return { ...candidate, seed };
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
  });
  const pools: SeedPool[] = [{ pool: "a", players: poolA.map(slot) }];
  if (poolB.length) pools.push({ pool: "b", players: poolB.map(slot) });
  return pools;
}
