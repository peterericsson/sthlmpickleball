import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { rankingHistory, type RankingSnapshot, type Sunday } from "../src/index.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");

function loadSundays(): Sunday[] {
  const dir = join(root, "data/sundays");
  return readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(readFileSync(join(dir, name), "utf8")) as Sunday);
}

function loadSnapshots(): RankingSnapshot[] {
  const dir = join(root, "data/rankings");
  return readdirSync(dir)
    .filter((name) => name.endsWith(".json"))
    .sort()
    .map((name) => JSON.parse(readFileSync(join(dir, name), "utf8")) as RankingSnapshot);
}

describe("saved ranking history", () => {
  const sundays = loadSundays();
  const saved = loadSnapshots();
  const fresh = rankingHistory(sundays);

  it("keeps one table per Sunday, matching the site formula", () => {
    expect(saved.map((snapshot) => snapshot.date)).toEqual(fresh.map((snapshot) => snapshot.date));
    expect(saved).toEqual(fresh);
  });

  it("ends on 13 dec with Peter K qualified", () => {
    expect(saved.at(-1)).toMatchObject({
      date: "2026-12-13",
      qualified: { name: "Peter K", date: "2026-12-13" },
    });
  });

  it("keeps the qualifier from before the rule change", () => {
    expect(saved.find((snapshot) => snapshot.date === "2026-11-15")?.qualified).toBeNull();
  });
});
