import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { rankingHistory, type RankingSnapshot, type Sunday } from "@sthlm/ranking";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sundayDir = join(root, "data/sundays");
const rankingDir = join(root, "data/rankings");

function loadSundays(): Sunday[] {
  return readdirSync(sundayDir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => JSON.parse(readFileSync(join(sundayDir, name), "utf8")) as Sunday)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function count(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

function record(snapshot: RankingSnapshot) {
  return [
    count(snapshot.sundayCount, "söndag", "söndagar"),
    count(snapshot.players.length, "spelare", "spelare"),
    count(snapshot.playerMatchCount, "match", "matcher"),
  ].join(" · ");
}

function table(snapshot: RankingSnapshot) {
  const lines = [
    "| # | Spelare | Omgångar | Närvaro | Matcher | W–L | Vinst% | Bollar | Poäng |",
    "| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
  ];
  for (const player of snapshot.players) {
    lines.push(
      `| ${player.rank} | ${player.name} | ${player.sundays} | ${player.showedUp}% | ${player.played} | ${player.wins}–${player.losses} | ${player.winPct}% | ${player.pointsWonPct}% | ${player.points} |`,
    );
  }
  return lines.join("\n");
}

function qualifiedLine(snapshot: RankingSnapshot) {
  if (!snapshot.qualified) return "Direktkval: ingen seedad Pool A ännu.";
  return `Direktkval: ${snapshot.qualified.name}, från ${snapshot.qualified.date}.`;
}

function markdown(snapshots: RankingSnapshot[]) {
  const sections = snapshots.map((snapshot) =>
    [`## ${snapshot.name}`, "", record(snapshot), "", qualifiedLine(snapshot), "", table(snapshot)].join("\n"),
  );
  return [
    "# Rankinghistorik",
    "",
    "En tabell per söndag. Siffrorna är rankingen som den såg ut den dagen, räknad med samma formel som sajten, av matcherna till och med den söndagen. En vinst i seedad Pool A räknas som 1,4.",
    "",
    "Samma siffror ligger i `data/rankings/`, en fil per datum. `docs/play-stats.md` är den äldre utskriften t.o.m. 22 nov, räknad med 1,25.",
    "",
    sections.join("\n\n"),
    "",
  ].join("\n");
}

const snapshots = rankingHistory(loadSundays());
mkdirSync(rankingDir, { recursive: true });
for (const snapshot of snapshots) {
  writeFileSync(join(rankingDir, `${snapshot.date}.json`), `${JSON.stringify(snapshot, null, 2)}\n`);
}
writeFileSync(join(root, "docs/ranking-history.md"), markdown(snapshots));
console.log(`wrote ${snapshots.length} rankings, latest ${snapshots.at(-1)?.date}`);
