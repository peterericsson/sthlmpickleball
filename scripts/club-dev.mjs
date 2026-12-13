// Local preview of the club page, mirroring the production paths without AWS.
// Serves apps/club under /sthlm-pickleball-club/ and builds /sthlm/data/events.json
// from data/sundays so the page loads the same data as it does live.
//
//   docker compose run --rm --service-ports web npm run dev:club
//   open http://localhost:5173/sthlm-pickleball-club/

import { createServer } from "node:http";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const club = path.join(root, "apps/club");
const sundays = path.join(root, "data/sundays");
const port = Number(process.env.PORT || 5174);
const base = "/sthlm-pickleball-club";

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { "cache-control": "no-store", ...headers });
  res.end(body);
}

async function sendFile(res, file) {
  const body = await readFile(file);
  send(res, 200, body, { "content-type": types[path.extname(file)] ?? "application/octet-stream" });
}

/** Same payload shape as lambda/publish: every event that has matches, by date. */
async function events() {
  const rows = [];
  for (const name of await readdir(sundays)) {
    if (!name.endsWith(".json")) continue;
    const event = JSON.parse(await readFile(path.join(sundays, name), "utf8"));
    if (Array.isArray(event.matches) && event.matches.length > 0) rows.push(event);
  }
  return rows.sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);

  try {
    if (pathname === "/") {
      send(res, 302, "", { location: base });
      return;
    }

    if (pathname === "/sthlm/data/events.json") {
      send(res, 200, JSON.stringify(await events()), {
        "content-type": "application/json; charset=utf-8",
      });
      return;
    }

    if (pathname === base || pathname.startsWith(`${base}/`)) {
      const rel = pathname.slice(base.length).replace(/^\/+/, "") || "index.html";
      const file = path.resolve(club, rel);
      if (!file.startsWith(club + path.sep)) {
        send(res, 403, "Forbidden");
        return;
      }
      const found = await stat(file).then(
        (info) => info.isFile(),
        () => false,
      );
      // Client-side routes fall back to index.html, like the CloudFront function.
      await sendFile(res, found ? file : path.join(club, "index.html"));
      return;
    }

    send(res, 404, "Not found");
  } catch (error) {
    send(res, 500, String(error));
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Club page: http://localhost:${port}${base}/`);
  console.log(`Events:    http://localhost:${port}${base}/events`);
});
