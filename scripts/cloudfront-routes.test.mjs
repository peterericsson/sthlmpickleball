import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./cloudfront-routes.js", import.meta.url), "utf8");

function route(uri) {
  const context = { event: { request: { uri, headers: {} } }, result: undefined };
  vm.createContext(context);
  vm.runInContext(`${source}\nresult = handler(event);`, context);
  return context.result;
}

function expectRedirect(result, location = "/sthlm-pickleball-club") {
  expect(result.statusCode).toBe(301);
  expect(result.headers.location.value).toBe(location);
}

describe("cloudfront routes", () => {
  it("sends the root to the club page", () => {
    for (const uri of ["/", "/index.html"]) {
      expectRedirect(route(uri));
    }
  });

  it("sends the old ranking URL and everything under it to the club page", () => {
    for (const uri of [
      "/sthlm",
      "/sthlm/",
      "/sthlm/ranking",
      "/sthlm/leagues/red",
      "/sthlm/results",
      "/sthlm/historik",
      "/sthlm/events/2026-12-06",
      "/sthlm/events/seed/20261206",
    ]) {
      expectRedirect(route(uri));
    }
  });

  it("leaves unrelated paths alone", () => {
    const result = route("/robots.txt");
    expect(result.uri).toBe("/robots.txt");
    expect(result.statusCode).toBeUndefined();
    expect(result.headers.location).toBeUndefined();
  });

  it("keeps the club page data reachable", () => {
    const result = route("/sthlm/data/events.json");
    expect(result.uri).toBe("/sthlm/data/events.json");
    expect(result.statusCode).toBeUndefined();
    expect(result.headers.location).toBeUndefined();
  });
});
