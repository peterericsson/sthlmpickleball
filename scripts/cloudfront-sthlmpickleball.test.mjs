import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  new URL("./cloudfront-sthlmpickleball.js", import.meta.url),
  "utf8",
);
const deploy = readFileSync(
  new URL("./deploy-sthlmpickleball-web.sh", import.meta.url),
  "utf8",
);
const deployClubWeb = readFileSync(
  new URL("./deploy-club-web.sh", import.meta.url),
  "utf8",
);

function route(uri) {
  const context = { event: { request: { uri } }, result: undefined };
  vm.createContext(context);
  vm.runInContext(`${source}\nresult = handler(event);`, context);
  return context.result;
}

describe("sthlmpickleball cloudfront function", () => {
  it("serves the SPA shell for root and extensionless routes", () => {
    for (const uri of [
      "/",
      "/index.html",
      "/events",
      "/events/2026-12-20",
      "/leagues/red",
      "/play/abc",
      "/tv/abc",
    ]) {
      expect(route(uri).uri).toBe("/index.html");
    }
  });

  it("leaves built assets and public files untouched", () => {
    for (const uri of [
      "/assets/index-abc.js",
      "/assets/index-abc.css",
      "/icon-192.png",
      "/icon-512.png",
      "/icon-maskable-512.png",
      "/manifest.webmanifest",
      "/mark.svg",
    ]) {
      expect(route(uri).uri).toBe(uri);
    }
  });

  it("deploys the root build to the sthlmpickleball bucket and distribution", () => {
    expect(deploy).toContain("rabbiteye-placeholder-sthlmpickleball-se");
    expect(deploy).toContain("E1IUSY736AFY49");
    expect(deploy).toContain("sthlmpickleball-club");
    expect(deploy).toContain("npm run build -w @sthlm/club-web");
    expect(deploy).toContain("--exclude \"manifest.webmanifest\"");
    expect(deployClubWeb).toContain("deploy-sthlmpickleball-web.sh");
  });
});
