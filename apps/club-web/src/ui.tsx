import { useState, type CSSProperties, type ReactNode } from "react";
import { NavLink } from "react-router-dom";
import type {
  PublicClub,
  PublicMatch,
  PublicMedalists,
  PublicPlayStatus,
  PublicStandingRow,
} from "./api";
import { useApp } from "./app-context";
import {
  matchSides,
  matchStateLabel,
  placeholderText,
  shortStandingName,
} from "./format";
import { useI18n } from "./i18n";

export function clubThemeStyle(club?: PublicClub | null): CSSProperties {
  return {
    "--club-color": club?.color ?? "#8A1C1C",
    "--club-color2": club?.color2 ?? "#1C3D6E",
  } as CSSProperties;
}

export function ClubLogo({
  club,
  size = "md",
}: {
  club?: PublicClub | null;
  size?: "sm" | "md" | "lg";
}) {
  const [failed, setFailed] = useState(false);
  if (club?.logoUrl && !failed) {
    return (
      <img
        className={`club-logo club-logo-${size}`}
        src={club.logoUrl}
        alt={club.name}
        onError={() => setFailed(true)}
      />
    );
  }
  const initials = (club?.name ?? "STHLM")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] ?? "")
    .join("")
    .toUpperCase();
  return (
    <span className={`club-logo club-logo-${size} club-logo-fallback`}>
      {initials}
    </span>
  );
}

export function SiteHeader({ club }: { club?: PublicClub | null }) {
  const { t, lang, setLang } = useI18n();
  const {
    homePath,
    leaguesPath,
    eventsPath,
    aboutPath,
    documentsPath,
    withKey,
  } = useApp();
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink to={withKey(homePath)} className="brand">
          <ClubLogo club={club} size="sm" />
          <span className="brand-copy">
            <strong>{club?.name ?? "STHLM Pickleball Club"}</strong>
            <small>{club?.slogan ?? "Pickleball i Stockholm"}</small>
          </span>
        </NavLink>
        <nav className="site-nav" aria-label="Huvudmeny">
          <NavLink
            to={withKey(homePath)}
            end
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {t("home")}
          </NavLink>
          <NavLink
            to={withKey(leaguesPath)}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {t("leagues")}
          </NavLink>
          <NavLink
            to={withKey(eventsPath)}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {t("events")}
          </NavLink>
          <NavLink
            to={withKey(aboutPath)}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {t("clubAbout")}
          </NavLink>
          <NavLink
            to={withKey(documentsPath)}
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            {t("documents")}
          </NavLink>
        </nav>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button
            type="button"
            className={lang === "sv" ? "active" : ""}
            onClick={() => setLang("sv")}
            aria-pressed={lang === "sv"}
          >
            SV
          </button>
          <button
            type="button"
            className={lang === "en" ? "active" : ""}
            onClick={() => setLang("en")}
            aria-pressed={lang === "en"}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const { t } = useI18n();
  const { withKey, aboutPath, privacyPath, documentsPath } = useApp();
  return (
    <footer className="site-footer">
      <span>STHLM Pickleball Club · Org.nr 802550-2371</span>
      <div className="footer-links">
        <NavLink to={withKey(aboutPath)}>{t("clubAbout")}</NavLink>
        <NavLink to={withKey(documentsPath)}>{t("documents")}</NavLink>
        <NavLink to={withKey(privacyPath)}>{t("privacy")}</NavLink>
        <span>Powered by Casper Play</span>
      </div>
    </footer>
  );
}

function DockIcon({
  kind,
}: {
  kind: "home" | "leagues" | "events" | "about" | "documents";
}) {
  if (kind === "documents") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 6 20V5a1.5 1.5 0 0 1 1-1.5Z" />
        <path d="M14 3.5V8h4M9 12h6M9 15.5h6" />
      </svg>
    );
  }
  if (kind === "about") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </svg>
    );
  }
  if (kind === "home") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6.5 9.5V20h11V9.5M10 20v-5h4v5" />
      </svg>
    );
  }
  if (kind === "leagues") {
    return (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
        <path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3M12 14v4M8.5 20h7M9.5 18h5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="4" y="5.5" width="16" height="14.5" rx="3" />
      <path d="M8 3.5v4M16 3.5v4M4 10h16" />
    </svg>
  );
}

function MobileTabDock() {
  const { t } = useI18n();
  const { homePath, leaguesPath, eventsPath, aboutPath, documentsPath, withKey } =
    useApp();
  return (
    <nav className="mobile-dock" aria-label="Huvudmeny">
      <div className="mobile-dock-track">
        <NavLink
          to={withKey(homePath)}
          end
          className={({ isActive }) =>
            isActive ? "mobile-dock-item active" : "mobile-dock-item"
          }
        >
          <DockIcon kind="home" />
          <span>{t("home")}</span>
        </NavLink>
        <NavLink
          to={withKey(leaguesPath)}
          className={({ isActive }) =>
            isActive ? "mobile-dock-item active" : "mobile-dock-item"
          }
        >
          <DockIcon kind="leagues" />
          <span>{t("leagues")}</span>
        </NavLink>
        <NavLink
          to={withKey(eventsPath)}
          className={({ isActive }) =>
            isActive ? "mobile-dock-item active" : "mobile-dock-item"
          }
        >
          <DockIcon kind="events" />
          <span>{t("events")}</span>
        </NavLink>
        <NavLink
          to={withKey(aboutPath)}
          className={({ isActive }) =>
            isActive ? "mobile-dock-item active" : "mobile-dock-item"
          }
        >
          <DockIcon kind="about" />
          <span>{t("aboutShort")}</span>
        </NavLink>
        <NavLink
          to={withKey(documentsPath)}
          className={({ isActive }) =>
            isActive ? "mobile-dock-item active" : "mobile-dock-item"
          }
        >
          <DockIcon kind="documents" />
          <span>{t("documentsShort")}</span>
        </NavLink>
      </div>
    </nav>
  );
}

export function PageShell({
  club,
  children,
  narrow = false,
}: {
  club?: PublicClub | null;
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <div className="site" style={clubThemeStyle(club)}>
      <SiteHeader club={club} />
      <main className={narrow ? "page page-narrow" : "page"}>{children}</main>
      <SiteFooter />
      <MobileTabDock />
    </div>
  );
}

export function PlayStatusPill({
  status,
  cancelled,
}: {
  status?: PublicPlayStatus;
  cancelled?: boolean;
}) {
  const { t } = useI18n();
  if (cancelled) {
    return <span className="status-pill status-cancelled">{t("cancelled")}</span>;
  }
  const key = status ?? "setup";
  const label =
    key === "live" ? t("live") : key === "finished" ? t("finished") : t("setup");
  return (
    <span className={`status-pill status-${key}`}>
      {key === "live" ? <span className="live-dot" /> : null}
      {label}
    </span>
  );
}

export function MatchStatusPill({ status }: { status: PublicMatch["status"] }) {
  const { t } = useI18n();
  return (
    <span className={`match-status match-status-${status}`}>
      {matchStateLabel(status, t)}
    </span>
  );
}

const FORMAT_KIND: Record<
  string,
  { kind: "rotating" | "americano" | "mexicano" | "doubles" | "singles"; color: string }
> = {
  round_robin_rotating: { kind: "rotating", color: "#3D6B9A" },
  balanced_social: { kind: "rotating", color: "#3D6B9A" },
  fixed_partner_round_robin: { kind: "doubles", color: "#2F7D5B" },
  singles_round_robin: { kind: "singles", color: "#8A5A9E" },
  americano: { kind: "americano", color: "#C4622D" },
  mexicano: { kind: "mexicano", color: "#6B4C9A" },
};

export function FormatIcon({ formatId }: { formatId: string }) {
  const meta = FORMAT_KIND[formatId] ?? {
    kind: "doubles" as const,
    color: "#2F7D5B",
  };
  return (
    <span
      className="format-icon"
      style={{ backgroundColor: meta.color }}
      aria-hidden
    >
      {meta.kind === "doubles" ? (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <circle cx="8" cy="8" r="3" />
          <path d="M2.5 19c0-3.2 2.4-5.2 5.5-5.2s5.5 2 5.5 5.2z" />
          <circle cx="16.5" cy="9" r="2.6" />
          <path d="M12 19c.2-2.9 2.1-4.8 4.8-4.8 2.7 0 4.5 1.9 4.7 4.8z" />
        </svg>
      ) : null}
      {meta.kind === "singles" ? (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
          <circle cx="12" cy="7" r="3.6" />
          <path d="M5 20c0-4.2 3-6.8 7-6.8s7 2.6 7 6.8z" />
        </svg>
      ) : null}
      {meta.kind === "rotating" ? (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <path d="M19 8a8 8 0 0 0-13.7-2.5" />
          <path d="M5 4v4h4" />
          <path d="M5 16a8 8 0 0 0 13.7 2.5" />
          <path d="M19 20v-4h-4" />
        </svg>
      ) : null}
      {meta.kind === "americano" ? (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="M12 5v14M7 10h.01M17 10h.01M7 14h.01M17 14h.01" strokeLinecap="round" />
        </svg>
      ) : null}
      {meta.kind === "mexicano" ? (
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 8h14M15 5l3 3-3 3" />
          <path d="M20 16H6M9 13l-3 3 3 3" />
        </svg>
      ) : null}
    </span>
  );
}

function sideText(
  names: string[],
  placeholder: PublicMatch["placeholderA"],
  lang: "sv" | "en",
): string {
  if (names.length > 0) return names.join(" / ");
  if (placeholder) return placeholderText(placeholder, lang);
  return "—";
}

export function MatchCard({
  match,
  compact = false,
  label,
  className,
}: {
  match: PublicMatch;
  compact?: boolean;
  label?: string;
  className?: string;
}) {
  const { t, lang } = useI18n();
  const { labelA, labelB } = matchSides(match);
  const a =
    match.sideA.length > 0 ? labelA : sideText([], match.placeholderA, lang);
  const b =
    match.sideB.length > 0 ? labelB : sideText([], match.placeholderB, lang);
  const winner = match.winnerSide;
  const complete = match.status === "complete";
  const games = match.games ?? [];
  const scoreColumns = Math.max(1, games.length);
  const scoreClass =
    scoreColumns === 2
      ? " match-card-cols-2"
      : scoreColumns >= 3
        ? " match-card-cols-3"
        : "";
  const scoresA = games.length > 0 ? games.map((game) => game.scoreA) : [match.scoreA];
  const scoresB = games.length > 0 ? games.map((game) => game.scoreB) : [match.scoreB];
  const courtLabel =
    match.courtName?.trim() || `${t("court")} ${match.court}`;
  return (
    <article className={`match-card${compact ? " match-card-compact" : ""} match-card-${match.status}${scoreClass}${className ? ` ${className}` : ""}`}>
      <header className="match-card-head">
        <span className="court-pill">{courtLabel}</span>
        {label || match.label ? (
          <span className="match-label">{label ?? match.label}</span>
        ) : null}
        <MatchStatusPill status={match.status} />
      </header>
      <div className="match-sides">
        <div className={`match-side${winner === "A" ? " winner" : complete ? " loser" : ""}`}>
          <span className="side-name">{a}</span>
          {scoresA.map((score, index) => (
            <span
              key={index}
              className={`side-score${score == null ? " empty" : ""}`}
            >
              {score ?? "–"}
            </span>
          ))}
        </div>
        <div className={`match-side${winner === "B" ? " winner" : complete ? " loser" : ""}`}>
          <span className="side-name">{b}</span>
          {scoresB.map((score, index) => (
            <span
              key={index}
              className={`side-score${score == null ? " empty" : ""}`}
            >
              {score ?? "–"}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function StandingsTable({
  rows,
  compact = false,
}: {
  rows: PublicStandingRow[];
  compact?: boolean;
}) {
  const { t } = useI18n();
  if (rows.length === 0) {
    return <p className="empty-note">{t("noStandings")}</p>;
  }
  return (
    <div className="standings-wrap">
      <table className={`standings${compact ? " standings-compact" : ""}`}>
        <thead>
          <tr>
            <th className="col-rank">{t("tableRank")}</th>
            <th className="col-team">{t("tableTeam")}</th>
            <th className="col-record">{t("tableRecord")}</th>
            <th>{t("tablePw")}</th>
            <th>{t("tablePl")}</th>
            <th className="col-diff">{t("tableDiff")}</th>
            <th>{t("tablePts")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const diff = row.pointsWon - row.pointsLost;
            return (
              <tr key={`${row.rank}-${row.name}`} className={row.rank <= 2 ? "top-row" : ""}>
                <td className="col-rank">
                  <span className={`rank-badge rank-${row.rank}`}>{row.rank}</span>
                </td>
                <td className="col-team" title={row.name}>
                  {shortStandingName(row.name)}
                </td>
                <td className="col-record">
                  {row.wins}–{row.draws}–{row.losses}
                </td>
                <td>{row.pointsWon}</td>
                <td>{row.pointsLost}</td>
                <td className={`col-diff${diff > 0 ? " positive" : diff < 0 ? " negative" : ""}`}>
                  {diff > 0 ? `+${diff}` : diff}
                </td>
                <td className="col-pts">{row.pointsFor}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function MedalistsCard({
  medalists,
  large = false,
}: {
  medalists: PublicMedalists;
  large?: boolean;
}) {
  const { t } = useI18n();
  const rows = [
    { key: "gold", label: t("gold"), name: medalists.gold, medal: "🥇" },
    { key: "silver", label: t("silver"), name: medalists.silver, medal: "🥈" },
    { key: "bronze", label: t("bronzePlace"), name: medalists.bronze, medal: "🥉" },
  ] as const;
  return (
    <div className={`medalists${large ? " medalists-large" : ""}`}>
      {rows.map((row) => (
        <div key={row.key} className={`medal-card medal-${row.key}`}>
          <div className="medal-icon">{row.medal}</div>
          <div className="medal-copy">
            <span className="medal-label">{row.label}</span>
            <strong className="medal-name">{row.name ?? "—"}</strong>
          </div>
        </div>
      ))}
    </div>
  );
}

export function PageError({
  error,
  onRetry,
}: {
  error: Error;
  onRetry?: () => void;
}) {
  const { t } = useI18n();
  const code = "code" in error ? String((error as { code?: unknown }).code ?? "") : "";
  const isAuth = code === "unauthorized" || code === "not_found" || code === "http_401" || code === "http_404";
  return (
    <div className="error-panel">
      <div className="error-icon">!</div>
      <h2>{isAuth ? t("hiddenLinkTitle") : "Något gick fel"}</h2>
      <p>{isAuth ? t("hiddenLinkBody") : error.message}</p>
      {onRetry ? (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          {t("retry")}
        </button>
      ) : null}
    </div>
  );
}

export function LoadingPanel() {
  const { t } = useI18n();
  return (
    <div className="loading-panel">
      <span className="spinner" />
      <span>{t("loading")}</span>
    </div>
  );
}
