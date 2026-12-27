import { useCallback, useMemo, useState } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
} from "react-router-dom";
import {
  AppContextProvider,
  useApp,
  type AppContextValue,
} from "./app-context";
import { I18nProvider, useI18n } from "./i18n";
import { InstallPrompt } from "./InstallPrompt";
import { AboutPage } from "./pages/About";
import { ClubHome } from "./pages/ClubHome";
import { DocumentsPage } from "./pages/Documents";
import { EventDetailPage } from "./pages/EventDetail";
import { EventsPage } from "./pages/Events";
import { LeagueDetailPage } from "./pages/LeagueDetail";
import { LeaguesPage } from "./pages/Leagues";
import { PlayPage } from "./pages/Play";
import { PrivacyPage } from "./pages/Privacy";
import { TvScreen } from "./pages/Tv";
import { PageShell } from "./ui";
import { useClubBrand } from "./useClubBrand";

const CLUB_SLUG =
  (import.meta.env.VITE_CLUB_SLUG as string | undefined)?.trim() ||
  "sthlm-pickleball-club";

function resolveInitialToken(): { token: string; usesQuery: boolean } {
  let queryKey = "";
  try {
    queryKey = (
      new URLSearchParams(window.location.search).get("key") ?? ""
    ).trim();
  } catch {
    queryKey = "";
  }
  let storedKey = "";
  try {
    storedKey = (window.sessionStorage.getItem("casper-publish-token") ?? "").trim();
  } catch {
    storedKey = "";
  }
  if (queryKey) {
    try {
      window.sessionStorage.setItem("casper-publish-token", queryKey);
    } catch {
      // ignore
    }
    return { token: queryKey, usesQuery: true };
  }
  if (storedKey) {
    return { token: storedKey, usesQuery: true };
  }
  const envKey = (
    (import.meta.env.VITE_CASPER_PUBLISH_TOKEN as string | undefined) ?? ""
  ).trim();
  return { token: envKey, usesQuery: false };
}

function AppProviders() {
  const [{ token, usesQuery }] = useState(resolveInitialToken);
  const withKey = useCallback(
    (path: string) => {
      if (!usesQuery || !token) return path;
      const sep = path.includes("?") ? "&" : "?";
      return `${path}${sep}key=${encodeURIComponent(token)}`;
    },
    [usesQuery, token],
  );
  const value = useMemo<AppContextValue>(
    () => ({
      slug: CLUB_SLUG,
      token,
      withKey,
      homePath: "/",
      leaguesPath: "/leagues",
      leaguePath: (leagueId) => `/leagues/${encodeURIComponent(leagueId)}`,
      eventsPath: "/events",
      eventPath: (eventId) => `/events/${encodeURIComponent(eventId)}`,
      playPath: (sessionId) => `/play/${encodeURIComponent(sessionId)}`,
      tvPath: (sessionId) =>
        sessionId ? `/tv/${encodeURIComponent(sessionId)}` : "/tv",
      aboutPath: "/about",
      privacyPath: "/privacy",
      documentsPath: "/documents",
    }),
    [token, withKey],
  );

  return (
    <AppContextProvider value={value}>
      <Routes>
        <Route path="/" element={<ClubHome />} />
        <Route path="/leagues" element={<LeaguesPage />} />
        <Route path="/leagues/:leagueId" element={<LeagueDetailPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/:eventId" element={<EventDetailPage />} />
        <Route path="/play/:sessionId" element={<PlayPage />} />
        <Route path="/tv" element={<TvScreen />} />
        <Route path="/tv/:sessionId" element={<TvScreen />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <InstallPrompt />
    </AppContextProvider>
  );
}

function NotFoundPage() {
  const { t } = useI18n();
  const { withKey, homePath } = useApp();
  const club = useClubBrand();
  return (
    <PageShell club={club}>
      <div className="error-panel">
        <h2>{t("notFound")}</h2>
        <Link className="btn btn-primary" to={withKey(homePath)}>
          {t("backHome")}
        </Link>
      </div>
    </PageShell>
  );
}

export function App() {
  const baseUrl = import.meta.env.BASE_URL;
  const basename = baseUrl === "/" ? "/" : baseUrl.replace(/\/$/, "");
  return (
    <I18nProvider>
      <BrowserRouter basename={basename}>
        <AppProviders />
      </BrowserRouter>
    </I18nProvider>
  );
}
