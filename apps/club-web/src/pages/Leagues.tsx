import { useCallback } from "react";
import { Link } from "react-router-dom";
import { fetchClubLeagues } from "../api";
import { useApp } from "../app-context";
import { formatShortDate } from "../format";
import { useI18n } from "../i18n";
import { LeagueColorDot } from "../LeagueBadge";
import { LoadingPanel, PageError, PageShell } from "../ui";
import { useApi } from "../useApi";

export function LeaguesPage() {
  const { t, lang } = useI18n();
  const { slug, token, withKey, homePath, leaguePath } = useApp();
  const load = useCallback(
    (signal: AbortSignal) => fetchClubLeagues(slug, token, signal),
    [slug, token],
  );
  const { data, error, refresh } = useApi(load, 15000);

  if (!data) {
    return (
      <PageShell>
        {error ? <PageError error={error} onRetry={refresh} /> : <LoadingPanel />}
      </PageShell>
    );
  }

  return (
    <PageShell club={data.club}>
      <Link to={withKey(homePath)} className="breadcrumb">
        ← {t("backHome")}
      </Link>
      <section className="page-hero">
        <span className="eyebrow">STHLM Pickleball Club</span>
        <h1>{t("leagues")}</h1>
        <p className="muted">{t("allLeaguePlays")}</p>
      </section>
      <div className="section-head">
        <h2>{t("leagues")}</h2>
        <span className="muted">{data.leagues.length}</span>
      </div>
      {data.leagues.length === 0 ? (
        <p className="empty-note">{t("noLeagues")}</p>
      ) : (
        <div className="league-list">
          {data.leagues.map((league) => (
            <Link
              key={league.id}
              to={withKey(leaguePath(league.id))}
              className="league-card league-card-league"
            >
              <div className="league-card-top">
                <span className="league-card-date">
                  <LeagueColorDot colorKey={league.colorKey} />
                  {league.playType === "singles"
                    ? lang === "sv"
                      ? "Singel"
                      : "Singles"
                    : lang === "sv"
                      ? "Dubbel"
                      : "Doubles"}
                </span>
                <span className="status-pill status-finished">
                  {league.active ? t("active") : t("inactive")}
                </span>
              </div>
              <h3>{league.name}</h3>
              <div className="league-card-meta">
                <span>{t("season")} {league.seasonId}</span>
                <span>{league.formatLabel}</span>
              </div>
              <div className="league-card-meta">
                <span>
                  {league.dayCount} {t("leagueDays")}
                </span>
                <span>
                  {league.playCount} {t("leaguePlays")}
                </span>
                {league.latestPlayAt ? (
                  <span>{formatShortDate(league.latestPlayAt, lang)}</span>
                ) : null}
              </div>
              <div className="league-card-foot">
                <span>{t("viewLeague")} →</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </PageShell>
  );
}
