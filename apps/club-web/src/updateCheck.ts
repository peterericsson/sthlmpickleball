export const UPDATE_CHECK_INTERVAL_MS = 5 * 60 * 1000;

export function normalizeAssetPath(src: string): string | null {
  try {
    return new URL(src, "https://sthlmpickleball.invalid").pathname;
  } catch {
    return null;
  }
}

export function extractBundlePathFromHtml(html: string): string | null {
  const scriptTags = html.match(/<script\b[^>]*>/gi) ?? [];
  for (const tag of scriptTags) {
    const src = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
    if (!src) continue;
    const path = normalizeAssetPath(src);
    if (path && /\/assets\/index-[^/]+\.js$/.test(path)) {
      return path;
    }
  }
  return null;
}

export function currentBundlePath(doc: Document = document): string | null {
  const script = doc.querySelector('script[type="module"][src*="/assets/"]');
  const src = script?.getAttribute("src");
  return src ? normalizeAssetPath(src) : null;
}
