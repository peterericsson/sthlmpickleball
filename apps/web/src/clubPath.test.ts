import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { isClubSite } from "./clubPath";

const page = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "pages/Club.tsx"), "utf8");

describe("club site path", () => {
  it("matches the public address and ignores the ranking app", () => {
    expect(isClubSite("/sthlm-pickleball-club")).toBe(true);
    expect(isClubSite("/sthlm-pickleball-club/")).toBe(true);
    expect(isClubSite("/sthlm/")).toBe(false);
    expect(isClubSite("/sthlm/events/seed/20261206")).toBe(false);
  });

  it("links only the current doubles league and stays a public club page", () => {
    expect(page).toContain('href="/sthlm/"');
    expect(page).toContain("STHLM Red Doubles");
    expect(page).toContain("STHLM Red Singles");
    expect(page).toContain("STHLM Tournaments");
    expect(page).not.toContain("noindex");
    expect(page).not.toContain("SvPF");
    expect(page).not.toContain("förbundet");
  });
});
