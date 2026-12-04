import type { Sunday } from "@sthlm/ranking";

export type EventPlace = {
  name: string;
  summary: string;
  lines: string[];
};

export type StoredSunday = Sunday & {
  place?: EventPlace;
};

const loaded = import.meta.glob("../../../data/sundays/*.json", {
  eager: true,
  import: "default",
}) as Record<string, StoredSunday>;

export function bundledSundays() {
  return Object.values(loaded).sort((a, b) => a.date.localeCompare(b.date));
}
