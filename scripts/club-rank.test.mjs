import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { rankSundays } from "@sthlm/ranking";
import { directQualifier, rankPlayed } from "../apps/club/rank.js";

const sundays = readdirSync(new URL("../data/sundays/", import.meta.url))
  .filter((name) => name.endsWith(".json"))
  .map((name) => JSON.parse(readFileSync(new URL(`../data/sundays/${name}`, import.meta.url), "utf8")))
  .filter((sunday) => sunday.matches?.length)
  .sort((a, b) => a.date.localeCompare(b.date));

describe("club ranking", () => {
  it("matches the league table and ignores seed fields", () => {
    const expected = rankSundays(sundays);
    const actual = rankPlayed(sundays);
    expect(actual.players).toEqual(
      expected.players.map((player) => ({
        rank: player.rank,
        name: player.name,
        sundays: player.sundays,
        showedUp: player.showedUp,
        played: player.played,
        wins: player.wins,
        losses: player.losses,
        winPct: player.winPct,
        pointsWonPct: player.pointsWonPct,
        points: player.points,
      })),
    );
    const source = readFileSync(new URL("../apps/club/rank.js", import.meta.url), "utf8");
    expect(source).not.toContain("seed");
    expect(source).not.toContain("dupr");
    expect(directQualifier(sundays)).toEqual(
      expected.medalists[0]
        ? { name: expected.medalists[0].name, date: expected.medalists[0].date }
        : null,
    );
  });
});
