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
        { pool: "a", players: [{ name: "Fredrik S", direct: true }] },
        { pool: "b", players: [{ name: "Stefan T", direct: false }] },
      ],
    },
  });
  assert.deepEqual(view.seed.pools[0].players, [{ name: "Fredrik S", direct: true }]);
  assert.equal(view.players, undefined);
  assert.equal(view.fullName, undefined);
  assert.equal(view.duprRating, undefined);
  assert.equal(publicSeed({ date: "2026-12-06" }), null);
});
