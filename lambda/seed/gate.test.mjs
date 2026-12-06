import assert from "node:assert/strict";
import test from "node:test";
import { codesMatch, publicSeed } from "./gate.mjs";

test("codesMatch accepts only the exact code", () => {
  assert.equal(codesMatch("4821", "4821"), true);
  assert.equal(codesMatch("4822", "4821"), false);
  assert.equal(codesMatch("48210", "4821"), false);
  assert.equal(codesMatch("4821", ""), false);
  assert.equal(codesMatch("", ""), false);
});

test("publicSeed keeps pool order and drops private fields", () => {
  const view = publicSeed({
    id: "2026-12-06",
    date: "2026-12-06",
    league: "red",
    fullName: "should drop",
    duprRating: 4.2,
    players: [{ name: "Hidden Order" }],
    matches: [],
    place: { name: "Rydbo 360", summary: "Rydbo 360, Åkersberga", lines: ["Brovallsvägen 21"] },
    seed: {
      pools: [
        {
          pool: "a",
          players: [{ name: "Fredrik S", direct: true, seed: 1, sessions: 2, weight: 0.5, sthlmRank: 1, duprRank: 1, sthlmPoints: 89, duprRating: 4.7, fullName: "Secret" }],
        },
        {
          pool: "b",
          players: [{ name: "Magnus S", direct: false, seed: 13.75, sessions: 1, weight: 0.25, sthlmRank: 7, duprRank: 16, duprMissing: true, sthlmPoints: 63 }],
        },
      ],
    },
  });
  assert.deepEqual(view.seed.pools[0].players, [
    { name: "Fredrik S", direct: true, seed: 1, sessions: 2, weight: 0.5, sthlmRank: 1, duprRank: 1, sthlmPoints: 89 },
  ]);
  assert.equal(view.seed.pools[0].players[0].duprRating, undefined);
  assert.equal(view.seed.pools[0].players[0].fullName, undefined);
  assert.deepEqual(view.seed.pools[1].players[0], {
    name: "Magnus S",
    direct: false,
    seed: 13.75,
    sessions: 1,
    weight: 0.25,
    sthlmRank: 7,
    duprRank: 16,
    duprMissing: true,
    sthlmPoints: 63,
  });
  assert.equal(view.players, undefined);
  assert.equal(view.fullName, undefined);
  assert.equal(view.duprRating, undefined);
  assert.equal(publicSeed({ date: "2026-12-06" }), null);
});
