import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = join(dirname(fileURLToPath(import.meta.url)), "../../..");

function textFiles(dir: string): string[] {
  const found: string[] = [];
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === "dist" || name === ".git") continue;
    const path = join(dir, name);
    const stat = statSync(path);
    if (stat.isDirectory()) {
      found.push(...textFiles(path));
      continue;
    }
    if (/\.(json|md|ts|tsx|mjs|js|py|css|txt)$/.test(name)) found.push(path);
  }
  return found;
}

describe("Magnus Stjern", () => {
  it("keeps one player key and only changes the surname spelling", () => {
    const players = JSON.parse(readFileSync(join(root, "data/players.json"), "utf8")) as Array<{
      name: string;
      fullName: string;
      duprId: string | null;
      duprRating: number | null;
    }>;
    const magnus = players.filter((player) => player.name === "Magnus S" || player.fullName.startsWith("Magnus "));
    expect(magnus).toEqual([
      { name: "Magnus S", fullName: "Magnus Stjern", sthlm: null, duprId: null, duprRating: null, duprUpdated: null },
    ]);
    const oldSurname = "Stj" + "ärn";
    const hits = textFiles(root).filter((path) => readFileSync(path, "utf8").includes(oldSurname));
    expect(hits).toEqual([]);
  });
});
