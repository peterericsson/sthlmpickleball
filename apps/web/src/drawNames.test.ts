import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { drawFor } from "./draws";

const css = readFileSync(join(dirname(fileURLToPath(import.meta.url)), "styles.css"), "utf8");

function rule(source: string, selector: string) {
  const start = source.indexOf(`${selector} {`);
  const end = source.indexOf("}", start);
  return source.slice(start, end);
}

describe("event name list", () => {
  it("keeps 6 Dec in seed order so the numbers run 1 to 8", () => {
    const draw = drawFor("2026-12-06");
    expect(draw?.pools.find((pool) => pool.id === "a")?.players).toEqual([
      "Fredrik S",
      "Peter K",
      "Gustaf G",
      "Peter E",
      "Lasse T",
      "Niklas S",
      "Daniel G",
      "Patrik S",
    ]);
    expect(draw?.pools.find((pool) => pool.id === "b")?.players).toEqual([
      "Stefan T",
      "Igor W",
      "Robert S",
      "André A",
      "Magnus S",
      "Anders E",
      "Mårre S",
      "Erik A",
    ]);
  });

  it("fills the first column downward, and uses one column on a phone", () => {
    const names = rule(css, ".draw-names");
    expect(names).toContain("columns: 2");
    expect(names).not.toContain("grid-template-columns");
    const phone = css.slice(css.indexOf("@media (max-width: 720px)"));
    expect(rule(phone, ".draw-names")).toContain("columns: 1");
  });
});
