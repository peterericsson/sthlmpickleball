import { existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DOCUMENT_GROUPS } from "../apps/club-web/src/pages/documentsContent.ts";

describe("public documents page", () => {
  it("lists statutes and the signed extra general meeting minutes", () => {
    const files = DOCUMENT_GROUPS.flatMap((group) =>
      group.documents.map((document) => document.file),
    );
    expect(files).toContain("dokument/stadgar-sthlm-pickleball-club.pdf");
    expect(files).toContain(
      "dokument/protokoll-extra-foreningsstamma-2026-12-21.pdf",
    );
  });

  it("keeps Swedish and English document metadata complete", () => {
    for (const group of DOCUMENT_GROUPS) {
      for (const lang of ["sv", "en"]) {
        expect(group.title[lang].trim()).not.toBe("");
        if (group.intro) expect(group.intro[lang].trim()).not.toBe("");
        if (group.empty) expect(group.empty[lang].trim()).not.toBe("");
      }
      for (const document of group.documents) {
        for (const lang of ["sv", "en"]) {
          expect(document.title[lang].trim()).not.toBe("");
          expect(document.description[lang].trim()).not.toBe("");
        }
      }
    }
  });

  it("publishes every referenced file from the club-web public folder", () => {
    for (const group of DOCUMENT_GROUPS) {
      for (const document of group.documents) {
        const file = new URL(
          `../apps/club-web/public/${document.file}`,
          import.meta.url,
        );
        expect(existsSync(file)).toBe(true);
        expect(statSync(file).size).toBeGreaterThan(1000);
      }
    }
  });
});
