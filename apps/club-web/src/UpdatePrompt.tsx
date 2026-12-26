import { useCallback, useEffect, useRef, useState } from "react";
import {
  currentBundlePath,
  extractBundlePathFromHtml,
  UPDATE_CHECK_INTERVAL_MS,
} from "./updateCheck";
import "./UpdatePrompt.css";

const COPY = {
  sv: {
    title: "Ny version finns",
    body: "Ladda om appen för att se det senaste innehållet.",
    reload: "Uppdatera",
    later: "Senare",
  },
  en: {
    title: "New version available",
    body: "Reload the app to see the latest content.",
    reload: "Reload",
    later: "Later",
  },
} as const;

type Lang = keyof typeof COPY;

function readLang(): Lang {
  return document.documentElement.lang === "en" ? "en" : "sv";
}

export function UpdatePrompt() {
  const [lang, setLang] = useState<Lang>(readLang);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const checking = useRef(false);

  useEffect(() => {
    const observer = new MutationObserver(() => setLang(readLang()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    return () => observer.disconnect();
  }, []);

  const checkForUpdate = useCallback(async () => {
    if (import.meta.env.DEV || checking.current) return;
    if (document.visibilityState !== "visible") return;
    const current = currentBundlePath();
    if (!current) return;
    checking.current = true;
    try {
      const url = new URL(
        `${import.meta.env.BASE_URL}index.html`,
        window.location.origin,
      );
      url.searchParams.set("v", String(Date.now()));
      const response = await fetch(url.toString(), { cache: "no-store" });
      if (!response.ok) return;
      const latest = extractBundlePathFromHtml(await response.text());
      if (latest && latest !== current) {
        setUpdateAvailable(true);
      }
    } catch {
      // Offline or transient errors are ignored; the next check retries.
    } finally {
      checking.current = false;
    }
  }, []);

  useEffect(() => {
    if (import.meta.env.DEV) return;
    void checkForUpdate();
    const interval = window.setInterval(() => {
      void checkForUpdate();
    }, UPDATE_CHECK_INTERVAL_MS);
    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        void checkForUpdate();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onVisibility);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onVisibility);
    };
  }, [checkForUpdate]);

  if (!updateAvailable || dismissed) return null;
  const copy = COPY[lang];

  return (
    <aside className="update-banner" role="status" aria-live="polite">
      <div className="update-banner-copy">
        <strong>{copy.title}</strong>
        <span>{copy.body}</span>
      </div>
      <div className="update-banner-actions">
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => window.location.reload()}
        >
          {copy.reload}
        </button>
        <button
          type="button"
          className="update-banner-later"
          onClick={() => setDismissed(true)}
        >
          {copy.later}
        </button>
      </div>
    </aside>
  );
}
