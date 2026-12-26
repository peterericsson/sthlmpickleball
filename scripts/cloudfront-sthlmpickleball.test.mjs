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

function route(uri, { host, querystring } = {}) {
  const request = { uri, querystring: querystring ?? {} };
  if (host) {
    request.headers = { host: { value: host } };
  }
  const context = { event: { request }, result: undefined };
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
      "/about",
      "/privacy",
      "/documents",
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
      "/robots.txt",
    ]) {
      expect(route(uri).uri).toBe(uri);
    }
  });

  it("redirects www to the apex domain and keeps path and query", () => {
    const apex = route("/events?view=pools", {
      host: "sthlmpickleball.se",
      querystring: { view: { value: "pools" } },
    });
    expect(apex.uri).toBe("/index.html");

    const www = route("/events/2026-12-20", {
      host: "www.sthlmpickleball.se",
      querystring: { view: { value: "pools" } },
    });
    expect(www.statusCode).toBe(301);
    expect(www.headers.location.value).toBe(
      "https://sthlmpickleball.se/events/2026-12-20?view=pools",
    );

    const root = route("/", { host: "WWW.STHLMPICKLEBALL.SE" });
    expect(root.headers.location.value).toBe("https://sthlmpickleball.se/");
  });

  it("makes the public site indexable", () => {
    const index = readFileSync(
      new URL("../apps/club-web/index.html", import.meta.url),
      "utf8",
    );
    expect(index).toContain('content="index, follow"');
    expect(index).not.toContain("noindex");
    const robots = readFileSync(
      new URL("../apps/club-web/public/robots.txt", import.meta.url),
      "utf8",
    );
    expect(robots).toContain("User-agent: *");
    expect(robots).toContain("Allow: /");
  });

  it("deploys the root build to the sthlmpickleball bucket and distribution", () => {
    expect(deploy).toContain("rabbiteye-placeholder-sthlmpickleball-se");
    expect(deploy).toContain("E1IUSY736AFY49");
    expect(deploy).toContain("sthlmpickleball-club");
    expect(deploy).toContain("npm run build -w @sthlm/club-web");
    expect(deploy).toContain("--exclude \"manifest.webmanifest\"");
    expect(deploy).toContain("--exclude \"robots.txt\"");
    expect(deploy).toContain("apps/club-web/dist/robots.txt");
    expect(deployClubWeb).toContain("deploy-sthlmpickleball-web.sh");
  });
});
