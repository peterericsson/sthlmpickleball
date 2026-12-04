import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { codesMatch, publicSeed } from "../../lambda/seed/gate.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const repo = path.resolve(root, "../..");

function seedCode() {
  if (process.env.SEED_CODE) return process.env.SEED_CODE.trim();
  try {
    return readFileSync(path.join(repo, ".seed-code"), "utf8").trim();
  } catch {
    return "";
  }
}

function localSeed(date: string) {
  const dir = path.join(repo, "data/seed");
  for (const name of readdirSync(dir)) {
    if (!name.endsWith(".json")) continue;
    const event = JSON.parse(readFileSync(path.join(dir, name), "utf8")) as { date?: string };
    if (event.date === date) return publicSeed(event);
  }
  return null;
}

function seedApi(): Plugin {
  return {
    name: "seed-api",
    configureServer(server) {
      server.middlewares.use("/api/seed", (req, res) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end();
          return;
        }
        const chunks: Buffer[] = [];
        req.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
        req.on("end", () => {
          let body: { date?: string; code?: string } = {};
          try {
            body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
          } catch {
            res.statusCode = 400;
            res.end();
            return;
          }
          res.setHeader("content-type", "application/json; charset=utf-8");
          res.setHeader("cache-control", "no-store");
          res.setHeader("x-robots-tag", "noindex, nofollow");
          if (!codesMatch(body.code, seedCode())) {
            res.statusCode = 401;
            res.end(JSON.stringify({ error: "code" }));
            return;
          }
          const view = localSeed(String(body.date || ""));
          if (!view) {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: "missing" }));
            return;
          }
          res.end(JSON.stringify(view));
        });
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), seedApi()],
  publicDir: path.resolve(root, "../../docs/images"),
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    watch: { usePolling: true },
    fs: { allow: [path.resolve(root, "../..")] },
  },
});
