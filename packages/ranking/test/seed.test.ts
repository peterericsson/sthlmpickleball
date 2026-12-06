import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { rankSundays, seedGaps, seedPools, type Sunday } from "../src/index.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");

function loadSundays(): Sunday[] {
  const dir = join(root, "data/sundays");
  return readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(readFileSync(join(dir, name), "utf8")) as Sunday)
    .sort((a, b) => a.date.localeCompare(b.date));
}

const signedUp = [
  "Peter E",
  "Mårre S",
  "Anders E",
  "Erik A",
  "Fredrik S",
  "Magnus S",
  "Peter K",
  "André A",
  "Daniel G",
  "Patrik S",
  "Stefan T",
  "Robert S",
  "Igor W",
  "Lasse T",
  "Gustaf G",
  "Niklas S",
];

describe("seedPools", () => {
  it("keeps a direct qualifier in Pool A even when their seed is last", () => {
    const field = Array.from({ length: 16 }, (_, index) => ({
      name: `P${String(index).padStart(2, "0")}`,
      sessions: 4,
      sthlmRank: index + 1,
      sthlmPoints: 100 - index,
      dupr: 5,
    }));
    const pools = seedPools(field, "P15");
    expect(pools[0].players.map((player) => player.name)).toEqual([
      "P00",
      "P01",
      "P02",
      "P03",
      "P04",
      "P05",
      "P06",
      "P15",
    ]);
    expect(pools[0].players.filter((player) => player.direct).map((player) => player.name)).toEqual(["P15"]);
    expect(pools[0].players[0]).toMatchObject({ seed: 1, sessions: 4, weight: 1, sthlmRank: 1, duprRank: 1, duprMissing: false });
    expect(pools[0].players.at(-1)).toMatchObject({ seed: 16, sessions: 4, weight: 1, sthlmRank: 16, duprRank: 16, direct: true });
    expect(pools[1].players[0].name).toBe("P07");
  });

  it("seeds 6 Dec with only Fredrik S directly qualified", () => {
    const ranking = rankSundays(loadSundays().filter((sunday) => sunday.date < "2026-12-06"));
    const roster = new Map(
      (JSON.parse(readFileSync(join(root, "data/players.json"), "utf8")) as Array<{ name: string; duprRating: number | null }>).map(
        (player) => [player.name, player],
      ),
    );
    const byName = new Map(ranking.players.map((player) => [player.name, player]));
    const candidates = signedUp.map((name) => {
      const row = byName.get(name);
      const person = roster.get(name);
      return {
        name,
        sessions: row?.sundays ?? 0,
        sthlmRank: row?.rank ?? null,
        sthlmPoints: row?.points ?? null,
        dupr: typeof person?.duprRating === "number" ? person.duprRating : null,
      };
    });

    const pools = seedPools(candidates, "Fredrik S");
    expect(pools.map((pool) => pool.pool)).toEqual(["a", "b"]);
    expect(pools[0].players.map((player) => player.name)).toEqual([
      "Fredrik S",
      "Peter K",
      "Gustaf G",
      "Peter E",
      "Lasse T",
      "Niklas S",
      "Daniel G",
      "Patrik S",
    ]);
    expect(pools[1].players.map((player) => player.name)).toEqual([
      "Stefan T",
      "Igor W",
      "Robert S",
      "André A",
      "Magnus S",
      "Anders E",
      "Mårre S",
      "Erik A",
    ]);
    expect(pools.flatMap((pool) => pool.players).filter((player) => player.direct).map((player) => player.name)).toEqual([
      "Fredrik S",
    ]);
    expect(candidates.find((player) => player.name === "Magnus S")?.dupr).toBeNull();
    const seeded = pools.flatMap((pool) => pool.players);
    expect(seeded.map((player) => [player.name, player.seed])).toEqual([
      ["Fredrik S", 1],
      ["Peter K", 2],
      ["Gustaf G", 2.25],
      ["Peter E", 4],
      ["Lasse T", 6],
      ["Niklas S", 8.75],
      ["Daniel G", 9],
      ["Patrik S", 10],
      ["Stefan T", 10.5],
      ["Igor W", 11],
      ["Robert S", 12],
      ["André A", 12.5],
      ["Magnus S", 13.75],
      ["Anders E", 14],
      ["Mårre S", 14],
      ["Erik A", 16],
    ]);
    expect(seeded.map((player) => [player.name, player.sessions, player.weight, player.sthlmRank, player.duprRank, player.duprMissing])).toEqual([
      ["Fredrik S", 2, 0.5, 1, 1, false],
      ["Peter K", 6, 1, 2, 8, false],
      ["Gustaf G", 1, 0.25, 3, 2, false],
      ["Peter E", 12, 1, 4, 12, false],
      ["Lasse T", 8, 1, 6, 4, false],
      ["Niklas S", 1, 0.25, 5, 10, false],
      ["Daniel G", 9, 1, 9, 6, false],
      ["Patrik S", 4, 1, 10, 5, false],
      ["Stefan T", 3, 0.75, 13, 3, false],
      ["Igor W", 7, 1, 11, 7, false],
      ["Robert S", 9, 1, 12, 9, false],
      ["André A", 1, 0.25, 8, 14, false],
      ["Magnus S", 1, 0.25, 7, 16, true],
      ["Anders E", 4, 1, 14, 15, false],
      ["Mårre S", 3, 0.75, 15, 11, false],
      ["Erik A", 5, 1, 16, 13, false],
    ]);
    for (const player of seeded) {
      expect(player).not.toHaveProperty("dupr");
      if (player.weight != null && player.sthlmRank != null && player.duprRank != null) {
        expect(player.weight * player.sthlmRank + (1 - player.weight) * player.duprRank).toBeCloseTo(player.seed ?? NaN);
      }
    }
    expect(seeded.find((player) => player.name === "Magnus S")).toMatchObject({ sthlmPoints: 63, direct: false });
    expect(seeded.find((player) => player.name === "Anders E")?.sthlmPoints).toBe(49);
    expect(seeded.find((player) => player.name === "Mårre S")?.sthlmPoints).toBe(35);
    expect(seedGaps(seeded.map((player) => player.seed))).toEqual([
      1, 0.25, 1.75, 2, 2.75, 0.25, 1, 0.5, 0.5, 1, 0.5, 1.25, 0.25, 0, 2, null,
    ]);
  });
});
