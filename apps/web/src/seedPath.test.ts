import { describe, expect, it } from "vitest";
import { seedDate, seedPath } from "./seedPath";

describe("seed paths", () => {
  it("builds a compact stamp and reads it back", () => {
    expect(seedPath("2026-12-06")).toBe("/events/seed/20261206");
    expect(seedDate("20261206")).toBe("2026-12-06");
    expect(seedDate("20240229")).toBe("2024-02-29");
  });

  it("rejects dashed dates and days that do not exist", () => {
    expect(seedDate("2026-12-06")).toBe("");
    expect(seedDate("20260229")).toBe("");
    expect(seedDate("20261340")).toBe("");
    expect(seedDate(undefined)).toBe("");
  });
});
