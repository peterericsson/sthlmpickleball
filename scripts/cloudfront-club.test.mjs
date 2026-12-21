import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

const source = readFileSync(new URL("./cloudfront-club.js", import.meta.url), "utf8");
const routes = readFileSync(new URL("./cloudfront-routes.js", import.meta.url), "utf8");
const deployClub = readFileSync(new URL("./deploy-club.sh", import.meta.url), "utf8");
const deployClubWeb = readFileSync(new URL("./deploy-club-web.sh", import.meta.url), "utf8");
const deployWeb = readFileSync(new URL("./deploy-web.sh", import.meta.url), "utf8");

function route(uri) {
  const context = { event: { request: { uri, headers: {} } }, result: undefined };
  vm.createContext(context);
  vm.runInContext(`${source}\nresult = handler(event);`, context);
  return context.result;
}

describe("club cloudfront function", () => {
  it("serves the archived static club page under /legacy and leaves its files alone", () => {
    for (const uri of [
      "/sthlm-pickleball-club/legacy",
      "/sthlm-pickleball-club/legacy/",
      "/sthlm-pickleball-club/legacy/events/2026-12-20",
    ]) {
      const result = route(uri);
      expect(result.uri).toBe("/sthlm-pickleball-club/legacy/index.html");
      expect(result.statusCode).toBeUndefined();
      expect(result.headers["x-sthlm-seed"]).toBeUndefined();
      expect(result.headers["x-sthlm-hidden"]).toBeUndefined();
      expect(result.headers["x-robots-tag"]).toBeUndefined();
    }
    expect(route("/sthlm-pickleball-club/legacy/fonts/courier-prime-latin-400-normal.woff2").uri).toBe(
      "/sthlm-pickleball-club/legacy/fonts/courier-prime-latin-400-normal.woff2",
    );
  });

  it("serves the club-web SPA at /sthlm-pickleball-club", () => {
    for (const uri of ["/sthlm-pickleball-club", "/sthlm-pickleball-club/"]) {
      const result = route(uri);
      expect(result.uri).toBe("/sthlm-pickleball-club/index.html");
      expect(result.statusCode).toBeUndefined();
    }
    expect(route("/sthlm-pickleball-club/events/abc").uri).toBe(
      "/sthlm-pickleball-club/index.html",
    );
    expect(route("/sthlm-pickleball-club/assets/index.js").uri).toBe(
      "/sthlm-pickleball-club/assets/index.js",
    );
  });

  it("redirects old /app links to the new club root", () => {
    const bare = route("/sthlm-pickleball-club/app");
    expect(bare.statusCode).toBe(301);
    expect(bare.headers.location.value).toBe("/sthlm-pickleball-club/");
    const slash = route("/sthlm-pickleball-club/app/");
    expect(slash.statusCode).toBe(301);
    expect(slash.headers.location.value).toBe("/sthlm-pickleball-club/");
    const nested = route("/sthlm-pickleball-club/app/events/abc");
    expect(nested.statusCode).toBe(301);
    expect(nested.headers.location.value).toBe(
      "/sthlm-pickleball-club/events/abc",
    );
  });

  it("keeps the ranking routes and the two deploy scripts apart", () => {
    expect(routes).toContain('"/sthlm-pickleball-club"');
    expect(deployClub).toContain('s3://${bucket}/sthlm-pickleball-club/legacy/');
    expect(deployClub).toContain('apps/club/.');
    expect(deployClub).not.toContain("events.json");
    expect(deployClub).not.toContain('s3://${bucket}/sthlm/');
    expect(deployWeb).toContain('s3://${bucket}/sthlm/');
    expect(deployWeb).not.toContain('s3://${bucket}/sthlm-pickleball-club/');
    expect(deployWeb).toContain("Club cache behavior is missing");
    expect(deployClubWeb).toContain('s3://${bucket}/sthlm-pickleball-club/');
    expect(deployClubWeb).not.toContain('s3://${bucket}/sthlm-pickleball-club/app/');
    expect(deployClubWeb).toContain('--exclude "legacy/*"');
    expect(deployClubWeb).not.toContain('s3://${bucket}/sthlm-pickleball-club/index.html');
    const page = readFileSync(new URL("../apps/club/app.js", import.meta.url), "utf8");
    const html = readFileSync(new URL("../apps/club/index.html", import.meta.url), "utf8");
    expect(page).not.toContain('href="/sthlm"');
    expect(page).not.toContain("noindex");
    expect(html).not.toContain("noindex");
    expect(page + html).not.toContain("SvPF");
  });

  it("ships a home screen manifest with icons", () => {
    const manifest = JSON.parse(
      readFileSync(new URL("../apps/club/manifest.webmanifest", import.meta.url), "utf8"),
    );
    expect(manifest.start_url).toBe("/sthlm-pickleball-club/");
    expect(manifest.scope).toBe("/sthlm-pickleball-club/");
    expect(manifest.display).toBe("standalone");
    expect(manifest.icons.map((icon) => icon.sizes)).toEqual(
      expect.arrayContaining(["192x192", "512x512"]),
    );
    expect(manifest.icons.some((icon) => icon.purpose === "maskable")).toBe(true);
    for (const icon of manifest.icons) {
      const file = readFileSync(
        new URL(`../apps/club/${icon.src.split("/").pop()}`, import.meta.url),
      );
      expect(file.length).toBeGreaterThan(1000);
    }
    const html = readFileSync(new URL("../apps/club/index.html", import.meta.url), "utf8");
    expect(html).toContain('rel="manifest"');
    expect(html).toContain('rel="apple-touch-icon"');
    expect(deployClub).toContain("manifest.webmanifest");
    for (const name of ["icon-192.png", "icon-512.png", "icon-maskable-512.png"]) {
      expect(deployClub).toContain(name);
    }
  });

  it("ships the new club-web manifest at the club root", () => {
    const manifest = JSON.parse(
      readFileSync(new URL("../apps/club-web/public/manifest.webmanifest", import.meta.url), "utf8"),
    );
    expect(manifest.start_url).toBe("/sthlm-pickleball-club/");
    expect(manifest.scope).toBe("/sthlm-pickleball-club/");
    expect(manifest.icons.map((icon) => icon.src)).toEqual(
      expect.arrayContaining([
        "/sthlm-pickleball-club/icon-192.png",
        "/sthlm-pickleball-club/icon-512.png",
        "/sthlm-pickleball-club/icon-maskable-512.png",
      ]),
    );
  });

  it("uploads the tournament posters the page references", () => {
    const page = readFileSync(new URL("../apps/club/app.js", import.meta.url), "utf8");
    const images = [...page.matchAll(/image: "([^"]+)"/g)].map((match) => match[1]);
    expect(images).toEqual(["tournament-2027-01-02.jpg", "tournament-2027-01-09.jpg"]);
    expect(deployClub).toContain("red-doubles.jpg");
    for (const name of [...images, "red-doubles.jpg"]) {
      expect(deployClub).toContain(name);
      const file = readFileSync(new URL(`../apps/club/${name}`, import.meta.url));
      expect(file.length).toBeGreaterThan(1000);
    }
  });
});
