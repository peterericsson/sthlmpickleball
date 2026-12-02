import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { rankSundays, sundayReport, type Sunday } from "../src/index.js";

const sundayDir = join(dirname(fileURLToPath(import.meta.url)), "../../../data/sundays");

function loadSundays(): Sunday[] {
  return readdirSync(sundayDir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(readFileSync(join(sundayDir, name), "utf8")) as Sunday)
    .sort((a, b) => a.date.localeCompare(b.date));
}

const expected: Array<[string, number, number, number]> = [
  ["Fredrik S", 89, 12, 2],
  ["Tomas T", 79, 27, 8],
  ["Peter K", 71, 27, 13],
  ["Gustaf G", 70, 6, 1],
  ["Peter E", 70, 41, 33],
  ["Niklas S", 67, 4, 3],
  ["Per-Axel G", 67, 8, 3],
  ["Lasse T", 66, 29, 20],
  ["Michael J", 64, 15, 9],
  ["Suda T", 64, 10, 8],
  ["Björn G", 63, 5, 2],
  ["Magnus S", 63, 5, 2],
  ["André A", 63, 5, 2],
  ["Johan B", 63, 5, 2],
  ["Daniel G", 62, 29, 28],
  ["Martin H", 62, 9, 5],
  ["Patrik S", 61, 13, 9],
  ["Stewe W", 61, 7, 4],
  ["Herman S", 58, 21, 22],
  ["Igor W", 58, 22, 21],
  ["Robert S", 57, 27, 31],
  ["Cuong T", 56, 3, 2],
  ["Stefan T", 55, 9, 8],
  ["Jessi E", 55, 6, 5],
  ["Isabelle E", 52, 18, 24],
  ["Anders E", 49, 11, 14],
  ["Filip T", 47, 3, 4],
  ["Peter H", 45, 7, 11],
  ["Andreas H", 41, 20, 54],
  ["Catharina S", 39, 2, 5],
  ["Mårre S", 35, 5, 14],
  ["Erik A", 33, 8, 25],
  ["Robert K", 32, 1, 6],
  ["Jonatan S", 32, 1, 6],
  ["Hildo S", 32, 1, 6],
  ["Hanna T", 28, 0, 5],
];

describe("red ranking from stored Sundays", () => {
  const ranking = rankSundays(loadSundays());

  it("keeps the published season totals", () => {
    expect(ranking.sundayCount).toBe(12);
    expect(ranking.players).toHaveLength(36);
    expect(ranking.playerMatchCount).toBe(839);
    expect(ranking.matchCap).toBe(74);
  });

  it("matches the published order, points and win–loss", () => {
    expect(ranking.players.map((row) => [row.name, row.points, row.wins, row.losses])).toEqual(expected);
  });

  it("rounds Michael J's win rate half up", () => {
    const michael = ranking.players.find((row) => row.name === "Michael J");
    expect(michael?.winPct).toBe(63);
    expect(michael?.showedUp).toBe(32);
  });

  it("keeps the Pool A winner from 29 nov", () => {
    expect(ranking.medalists).toEqual([{ place: 1, name: "Fredrik S", date: "2026-11-29" }]);
  });

  it("leaves Jonas O off the list", () => {
    expect(ranking.players.some((row) => row.name === "Jonas O")).toBe(false);
  });
});

describe("sunday box scores", () => {
  const byDate = new Map(loadSundays().map((sunday) => [sunday.date, sunday]));

  it("matches 16 aug, including the tie order", () => {
    const [pool] = sundayReport(byDate.get("2026-08-16")!);
    expect(pool.rows.map((row) => row.name)).toEqual([
      "Michael J",
      "Peter E",
      "Isabelle E",
      "Cuong T",
      "Igor W",
      "Anders E",
      "Andreas H",
      "Hanna T",
    ]);
    expect(pool.matches).toHaveLength(10);
    expect(pool.matches[0]).toMatchObject({ score1: 2, score2: 11, team1: ["Hanna T", "Igor W"] });
  });

  it("keeps Jonas O on 23 aug and ranks Lasse ahead of Daniel", () => {
    const [pool] = sundayReport(byDate.get("2026-08-23")!);
    const names = pool.rows.map((row) => row.name);
    expect(names.indexOf("Lasse T")).toBeLessThan(names.indexOf("Daniel G"));
    const jonas = pool.rows.at(-1);
    expect(jonas).toMatchObject({ name: "Jonas O", wins: 0, losses: 5, pf: 17, pa: 55 });
  });

  it("splits 29 nov into Pool A and Pool B with every pool match", () => {
    const [d1, d2] = sundayReport(byDate.get("2026-11-29")!);
    expect(d1.label).toBe("Pool A");
    expect(d2.label).toBe("Pool B");
    expect(d1.rows.map((row) => row.name).slice(0, 3)).toEqual(["Fredrik S", "Peter E", "Suda T"]);
    expect(d1.rows).toHaveLength(8);
    expect(d2.rows).toHaveLength(8);
    expect(d1.matches).toHaveLength(14);
    expect(d2.matches).toHaveLength(14);
  });
});
