import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useI18n } from "./i18n";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

const DISMISS_KEY = "sthlm-install-prompt-dismissed";
const DISMISS_FOR_MS = 30 * 24 * 60 * 60 * 1000;
const SHOW_DELAY_MS = 2500;

function isStandaloneMode(): boolean {
  if (typeof window === "undefined") return false;
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.matchMedia("(display-mode: fullscreen)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return standalone;
}

function isIosDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

function isAndroidDevice(): boolean {
  if (typeof navigator === "undefined") return false;
  return /Android/i.test(navigator.userAgent);
}

function wasRecentlyDismissed(): boolean {
  try {
    const raw = window.localStorage.getItem(DISMISS_KEY);
    if (!raw) return false;
    const at = Number(raw);
    return Number.isFinite(at) && Date.now() - at < DISMISS_FOR_MS;
  } catch {
    return false;
  }
}

function ShareIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 15V4" />
      <path d="m8 8 4-4 4 4" />
      <path d="M7 11H6a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-1" />
    </svg>
  );
}

export function InstallPrompt() {
  const { t } = useI18n();
  const location = useLocation();
  const ios = isIosDevice();
  const android = isAndroidDevice();
  const eligible = ios || android;
  const [standalone, setStandalone] = useState(isStandaloneMode);
  const [visible, setVisible] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (!eligible) return;
    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setVisible(false);
      setSheetOpen(false);
      setStandalone(true);
      try {
        window.localStorage.removeItem(DISMISS_KEY);
      } catch {
        // ignore
      }
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    const media = window.matchMedia("(display-mode: standalone)");
    const onDisplayChange = () => setStandalone(isStandaloneMode());
    media.addEventListener?.("change", onDisplayChange);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
      media.removeEventListener?.("change", onDisplayChange);
    };
  }, [eligible]);

  useEffect(() => {
    if (!eligible || standalone || wasRecentlyDismissed()) {
      setVisible(false);
      return;
    }
    if (location.pathname.startsWith("/tv")) return;
    const timer = window.setTimeout(() => setVisible(true), SHOW_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [eligible, standalone, location.pathname]);

  if (!eligible || standalone || !visible || location.pathname.startsWith("/tv")) {
    return null;
  }

  function dismiss() {
    setVisible(false);
    setSheetOpen(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // ignore
    }
  }

  async function startInstall() {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        setDeferredPrompt(null);
        if (choice.outcome === "accepted") {
          setVisible(false);
        } else {
          dismiss();
        }
        return;
      } catch {
        // fall through to the manual instructions
      }
    }
    setSheetOpen(true);
  }

  const sheetOptions = ios
    ? [
        { icon: <ShareIcon />, text: t("installIosStep1") },
        { icon: <span>＋</span>, text: t("installIosStep2") },
        { icon: <span>✓</span>, text: t("installIosStep3") },
      ]
    : [{ icon: <span>⋮</span>, text: t("installAndroidMenu") }];

  return (
    <>
      <aside className="install-prompt" role="region" aria-label={t("installTitle")}>
        <img
          className="install-prompt-icon"
          src={`${import.meta.env.BASE_URL}icon-192.png`}
          alt=""
        />
        <div className="install-prompt-copy">
          <strong>{t("installTitle")}</strong>
          <span>{t("installBody")}</span>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm install-prompt-action"
          onClick={() => void startInstall()}
        >
          {deferredPrompt ? t("installAdd") : t("installHow")}
        </button>
        <button
          type="button"
          className="install-prompt-close"
          onClick={dismiss}
          aria-label={t("close")}
        >
          ×
        </button>
      </aside>

      {sheetOpen ? (
        <div
          className="install-sheet-backdrop"
          role="presentation"
          onClick={dismiss}
        >
          <section
            className="install-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="install-sheet-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="install-sheet-handle" aria-hidden />
            <div className="install-sheet-head">
              <img
                className="install-prompt-icon"
                src={`${import.meta.env.BASE_URL}icon-192.png`}
                alt=""
              />
              <div>
                <h2 id="install-sheet-title">{t("installTitle")}</h2>
                <p>{t("installSheetLead")}</p>
              </div>
            </div>
            {ios ? (
              <p className="install-sheet-note">{t("installIosBrowserNote")}</p>
            ) : null}
            <ol className="install-steps">
              {sheetOptions.map((option, index) => (
                <li key={index}>
                  <span className="install-step-icon">{option.icon}</span>
                  <span>{option.text}</span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              className="btn btn-primary"
              onClick={dismiss}
            >
              {t("close")}
            </button>
          </section>
        </div>
      ) : null}
    </>
  );
}
