import type { SeedPool, Sunday } from "@sthlm/ranking";

export type EventPlace = {
  name: string;
  summary: string;
  lines: string[];
};

export type StoredSunday = Sunday & {
  place?: EventPlace;
  seed?: { pools: SeedPool[] };
};

const loaded = import.meta.glob("../../../data/sundays/*.json", {
  eager: true,
  import: "default",
}) as Record<string, StoredSunday>;

const seeded = import.meta.glob("../../../data/seed/*.json", {
  eager: true,
  import: "default",
}) as Record<string, StoredSunday>;

export function bundledSundays() {
  return [...Object.values(loaded), ...Object.values(seeded)].sort((a, b) => a.date.localeCompare(b.date));
}
