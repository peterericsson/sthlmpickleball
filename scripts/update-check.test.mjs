import { describe, expect, it } from "vitest";
import {
  extractBundlePathFromHtml,
  normalizeAssetPath,
} from "../apps/club-web/src/updateCheck.ts";

describe("app update check", () => {
  it("finds the hashed bundle in a root-hosted index", () => {
    const html = `<!doctype html><script type="module" crossorigin src="/assets/index-BAM3rfur.js"></script>`;
    expect(extractBundlePathFromHtml(html)).toBe("/assets/index-BAM3rfur.js");
  });

  it("finds the hashed bundle in the pickleplay base path", () => {
    const html = `<!doctype html><script type="module" crossorigin src="/sthlm-pickleball-club/assets/index-BOZJJHS2.js"></script>`;
    expect(extractBundlePathFromHtml(html)).toBe(
      "/sthlm-pickleball-club/assets/index-BOZJJHS2.js",
    );
  });

  it("ignores non-app scripts and missing sources", () => {
    expect(
      extractBundlePathFromHtml(
        `<script src="/other.js"></script><script type="module"></script>`,
      ),
    ).toBeNull();
    expect(extractBundlePathFromHtml("<html></html>")).toBeNull();
  });

  it("normalizes absolute asset URLs", () => {
    expect(normalizeAssetPath("https://sthlmpickleball.se/assets/index-abc.js")).toBe(
      "/assets/index-abc.js",
    );
  });
});
