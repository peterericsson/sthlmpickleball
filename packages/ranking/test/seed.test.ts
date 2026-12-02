import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { rankSundays, seedPools, type Sunday } from "../src/index.js";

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
  "Filip T",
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
    expect(pools[1].players[0].name).toBe("P07");
  });

  it("seeds 6 Dec with only Fredrik S directly qualified", () => {
    const ranking = rankSundays(loadSundays());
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
      "Gustaf G",
      "Peter E",
      "Lasse T",
      "Niklas S",
      "Daniel G",
      "Patrik S",
      "Stefan T",
    ]);
    expect(pools[1].players.map((player) => player.name)).toEqual([
      "Igor W",
      "Robert S",
      "André A",
      "Anders E",
      "Filip T",
      "Magnus S",
      "Mårre S",
      "Erik A",
    ]);
    expect(pools.flatMap((pool) => pool.players).filter((player) => player.direct).map((player) => player.name)).toEqual([
      "Fredrik S",
    ]);
    expect(candidates.find((player) => player.name === "Magnus S")?.dupr).toBeNull();
  });
});
