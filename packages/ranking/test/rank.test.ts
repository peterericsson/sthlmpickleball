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
  ["Fredrik S", 99, 18, 3],
  ["Tomas T", 79, 27, 8],
  ["Niklas S", 73, 8, 6],
  ["Peter E", 72, 45, 36],
  ["Patrik S", 71, 18, 11],
  ["Peter K", 69, 33, 21],
  ["Gustaf G", 68, 9, 5],
  ["Magnus S", 67, 10, 4],
  ["Lasse T", 67, 35, 28],
  ["Per-Axel G", 67, 8, 3],
  ["Michael J", 64, 15, 9],
  ["Suda T", 64, 14, 11],
  ["Björn G", 63, 5, 2],
  ["Johan B", 63, 5, 2],
  ["Daniel G", 62, 31, 33],
  ["Stewe W", 61, 7, 4],
  ["Stefan T", 61, 14, 10],
  ["Robert S", 59, 34, 38],
  ["Herman S", 58, 21, 22],
  ["Igor W", 58, 25, 25],
  ["Cuong T", 56, 3, 2],
  ["Jessi E", 55, 6, 5],
  ["Martin H", 55, 11, 10],
  ["Fredrik T", 55, 4, 3],
  ["Isabelle E", 52, 18, 24],
  ["Anders E", 50, 14, 18],
  ["André A", 47, 9, 12],
  ["Filip T", 47, 3, 4],
  ["Peter H", 45, 7, 11],
  ["Mårre S", 42, 9, 17],
  ["Erik A", 41, 15, 32],
  ["Andreas H", 41, 20, 54],
  ["Catharina S", 39, 2, 5],
  ["Robert K", 32, 1, 6],
  ["Jonatan S", 32, 1, 6],
  ["Hildo S", 32, 1, 6],
  ["Hanna T", 28, 0, 5],
];

describe("red ranking from stored Sundays", () => {
  const ranking = rankSundays(loadSundays());

  it("keeps the published season totals", () => {
    expect(ranking.sundayCount).toBe(14);
    expect(ranking.players).toHaveLength(37);
    expect(ranking.playerMatchCount).toBe(1007);
    expect(ranking.matchCap).toBe(88);
  });

  it("matches the published order, points and win–loss", () => {
    expect(ranking.players.map((row) => [row.name, row.points, row.wins, row.losses])).toEqual(expected);
  });

  it("rounds Michael J's win rate half up", () => {
    const michael = ranking.players.find((row) => row.name === "Michael J");
    expect(michael?.winPct).toBe(63);
    expect(michael?.showedUp).toBe(27);
  });

  it("keeps the latest winner from 13 dec", () => {
    expect(ranking.medalists).toEqual([{ place: 1, name: "Peter K", date: "2026-12-13" }]);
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

  it("records 6 dec, with Fredrik winning Pool A and Magnus winning Pool B", () => {
    const [d1, d2] = sundayReport(byDate.get("2026-12-06")!);
    expect(d1.label).toBe("Pool A");
    expect(d2.label).toBe("Pool B");
    expect(d1.rows[0]).toMatchObject({ name: "Fredrik S", wins: 6, losses: 1 });
    expect(d2.rows[0]).toMatchObject({ name: "Magnus S", wins: 5, losses: 2 });
    expect(d1.matches).toHaveLength(14);
    expect(d2.matches).toHaveLength(14);
    expect(d1.matches[0]).toMatchObject({
      score1: 11,
      score2: 6,
      team1: ["Fredrik S", "Patrik S"],
      team2: ["Peter E", "Lasse T"],
    });
  });
});
