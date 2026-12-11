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

describe("cloudfront routes", () => {
  it("keeps the compact seed URL private", () => {
    const result = route("/sthlm/events/seed/20261206");
    expect(result.uri).toBe("/sthlm/index.html");
    expect(result.headers["x-sthlm-seed"].value).toBe("1");
    expect(result.statusCode).toBeUndefined();
  });

  it("answers the old seed URL with an empty 404", () => {
    const result = route("/sthlm/events/2026-12-06/seed");
    expect(result.statusCode).toBe(404);
    expect(result.headers.location).toBeUndefined();
    expect(result.headers["x-robots-tag"].value).toBe("noindex, nofollow");
    expect(result.body).toBeUndefined();
  });

  it("hides the ranking history page from search engines", () => {
    const result = route("/sthlm/historik");
    expect(result.uri).toBe("/sthlm/index.html");
    expect(result.headers["x-sthlm-hidden"].value).toBe("1");
    expect(result.statusCode).toBeUndefined();
  });

  it("serves the public club page from the domain root", () => {
    for (const uri of ["/sthlm-pickleball-club", "/sthlm-pickleball-club/"]) {
      const result = route(uri);
      expect(result.uri).toBe("/sthlm/index.html");
      expect(result.statusCode).toBeUndefined();
      expect(result.headers["x-sthlm-seed"]).toBeUndefined();
      expect(result.headers["x-sthlm-hidden"]).toBeUndefined();
      expect(result.headers["x-robots-tag"]).toBeUndefined();
    }
  });

  it("leaves a played event page alone", () => {
    const result = route("/sthlm/events/2026-12-06");
    expect(result.uri).toBe("/sthlm/index.html");
    expect(result.headers["x-sthlm-seed"]).toBeUndefined();
    expect(result.statusCode).toBeUndefined();
  });
});
