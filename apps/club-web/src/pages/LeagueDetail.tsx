import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  fetchClubLeague,
  type LeagueRankingHistoryPoint,
  type LeagueRankingRow,
  type PublicLeagueDetail,
} from "../api";
import { useApp } from "../app-context";
import { formatShortDate } from "../format";
import { useI18n } from "../i18n";
import { LeagueColorDot } from "../LeagueBadge";
import {
  FormatIcon,
  LoadingPanel,
  PageError,
  PageShell,
  PlayStatusPill,
} from "../ui";
import { useApi } from "../useApi";

export function LeagueDetailPage() {
  const { t, lang } = useI18n();
  const { leagueId = "" } = useParams();
  const { slug, token, withKey, homePath, leaguesPath, playPath } = useApp();
  const [tab, setTab] = useState<"ranking" | "days">("ranking");
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);
  const load = useCallback(
    (signal: AbortSignal) => fetchClubLeague(slug, leagueId, token, signal),
    [slug, leagueId, token],
  );
  const { data, error, refresh } = useApi(load, 10000);

  if (!data) {
    return (
      <PageShell>
        {error ? <PageError error={error} onRetry={refresh} /> : <LoadingPanel />}
      </PageShell>
    );
  }

  const league = data.league;

  return (
    <PageShell club={data.club}>
      <div className="back-link-row">
        <Link to={withKey(homePath)} className="breadcrumb" style={{ marginBottom: 0 }}>
          ← {t("backHome")}
        </Link>
        <Link to={withKey(leaguesPath)} className="breadcrumb" style={{ marginBottom: 0 }}>
          {t("backLeagues")}
        </Link>
      </div>

      <section className={`page-hero league-hero league-accent-${league.colorKey}`}>
        <div className="page-hero-row">
          <div>
            <span className="eyebrow">
              <LeagueColorDot colorKey={league.colorKey} />
              {t("leagues")} · {t("season")} {league.seasonId}
            </span>
            <h1>{league.name}</h1>
          </div>
          <span className="status-pill status-finished">
            {league.active ? t("active") : t("inactive")}
          </span>
        </div>
        <div className="spotlight-meta">
          <span>{league.formatLabel}</span>
          <span>
            {league.playType === "singles"
              ? lang === "sv"
                ? "Singel"
                : "Singles"
              : lang === "sv"
                ? "Dubbel"
                : "Doubles"}
          </span>
          <span>
            {league.dayCount} {t("leagueDays")}
          </span>
          <span>
            {league.playCount} {t("leaguePlays")}
          </span>
        </div>
      </section>

      <div className="tab-row">
        <div className="tabs" role="tablist" aria-label={league.name}>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "ranking"}
            className={tab === "ranking" ? "tab active" : "tab"}
            onClick={() => setTab("ranking")}
          >
            {t("leagueRanking")}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "days"}
            className={tab === "days" ? "tab active" : "tab"}
            onClick={() => setTab("days")}
          >
            {t("leagueDaysTab")}
          </button>
        </div>
      </div>

      {tab === "ranking" ? (
        <section className="panel">
          <div className="panel-head">
            <h2>{t("leagueRanking")}</h2>
            <small>
              {league.seasonId} · {league.ranking.rows.length}
            </small>
          </div>
          <p className="league-ranking-note">{t("leagueRankingNote")}</p>
          {league.ranking.rows.length === 0 ? (
            <p className="empty-note">{t("noLeagueRanking")}</p>
          ) : (
            <LeagueRankingTable
              rows={league.ranking.rows}
              onSelect={(name) => setSelectedPlayer(name)}
            />
          )}
        </section>
      ) : (
        <>
          <div className="section-head">
            <h2>{t("leagueDaysTab")}</h2>
            <span className="muted">{league.days.length}</span>
          </div>
          {league.days.length === 0 ? (
            <p className="empty-note">{t("noLeaguePlays")}</p>
          ) : (
            <div className="league-day-list">
              {league.days.map((day) => (
                <section className="league-day-card" key={day.id}>
                  <div className="league-day-head">
                    <span className="league-card-date">
                      <LeagueColorDot colorKey={league.colorKey} />
                      {day.startsAt
                        ? formatShortDate(day.startsAt, lang)
                        : day.id}
                    </span>
                    <span className="muted">
                      {day.plays.length} {t("leaguePlays")}
                    </span>
                  </div>
                  <div className="league-day-plays">
                    {day.plays.map((play) => (
                      <Link
                        key={play.sessionId}
                        to={withKey(playPath(play.sessionId))}
                        className="league-play-row"
                      >
                        <FormatIcon formatId={play.formatId} />
                        <div className="league-play-copy">
                          <strong>{play.name}</strong>
                          <span>
                            {play.entrantCount}{" "}
                            {lang === "sv" ? "spelare" : "players"}
                            {play.rounds
                              ? ` · ${play.rounds} ${lang === "sv" ? "omgångar" : "rounds"}`
                              : ""}
                          </span>
                        </div>
                        <PlayStatusPill status={play.status} />
                        <span className="league-play-arrow">→</span>
                      </Link>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </>
      )}
      {selectedPlayer ? (
        <PlayerProgressDialog
          league={league}
          row={
            league.ranking.rows.find((row) => row.name === selectedPlayer) ??
            null
          }
          onClose={() => setSelectedPlayer(null)}
        />
      ) : null}
    </PageShell>
  );
}

function LeagueRankingTable({
  rows,
  onSelect,
}: {
  rows: LeagueRankingRow[];
  onSelect: (name: string) => void;
}) {
  const { t } = useI18n();
  const maxPoints = Math.max(1, ...rows.map((row) => row.points));
  return (
    <div className="standings-wrap">
      <table className="standings league-ranking-table">
        <thead>
          <tr>
            <th className="col-rank">{t("tableRank")}</th>
            <th className="col-team">{t("playerColumn")}</th>
            <th>{t("daysColumn")}</th>
            <th>{t("matches")}</th>
            <th className="col-record">{t("tableRecord")}</th>
            <th className="col-diff">{t("winPctColumn")}</th>
            <th>{t("pointsColumn")}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const progress = Math.max(4, Math.round((row.points / maxPoints) * 100));
            return (
              <tr
                key={`${row.rank}-${row.name}`}
                className={`${row.rank <= 3 ? "top-row " : ""}ranking-click-row`}
                onClick={() => onSelect(row.name)}
              >
                <td className="col-rank">
                  <span className={`rank-badge rank-${row.rank}`}>{row.rank}</span>
                </td>
                <td className="col-team" title={row.name}>
                  <button
                    type="button"
                    className="ranking-player-button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelect(row.name);
                    }}
                  >
                    <span className="ranking-player-name">{row.name}</span>
                    <span className="ranking-mini-track" aria-hidden>
                      <span
                        className="ranking-mini-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </span>
                  </button>
                </td>
                <td>{row.days}</td>
                <td>{row.played}</td>
                <td className="col-record">
                  {row.wins}–{row.draws}–{row.losses}
                </td>
                <td className="col-diff">{row.winPct}%</td>
                <td className="col-pts">{row.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function PlayerProgressDialog({
  league,
  row,
  onClose,
}: {
  league: PublicLeagueDetail;
  row: LeagueRankingRow | null;
  onClose: () => void;
}) {
  const { t, lang } = useI18n();
  if (!row) {
    return null;
  }
  const history = row.history ?? [];
  const first = history[0];
  const last = history[history.length - 1];
  const maxPoints = Math.max(
    1,
    row.points,
    ...history.map((point) => point.points),
  );
  return (
    <div className="player-dialog-backdrop" role="presentation" onClick={onClose}>
      <div
        className="player-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={row.name}
        onClick={(event) => event.stopPropagation()}
      >
        <header className="player-dialog-head">
          <div>
            <span className="eyebrow">{league.name}</span>
            <h2>{row.name}</h2>
          </div>
          <button
            type="button"
            className="player-dialog-close"
            onClick={onClose}
            aria-label={t("close")}
          >
            ×
          </button>
        </header>

        <div className="player-detail-summary">
          <div className="player-summary-stat">
            <strong>#{row.rank}</strong>
            <small>{t("rankLabel")}</small>
          </div>
          <div className="player-summary-stat">
            <strong>{row.points}</strong>
            <small>{t("pointsColumn")}</small>
          </div>
          <div className="player-summary-stat">
            <strong>{row.days}</strong>
            <small>{t("daysColumn")}</small>
          </div>
          <div className="player-summary-stat">
            <strong>{row.winPct}%</strong>
            <small>{t("winPctColumn")}</small>
          </div>
        </div>

        <section className="player-progress-card">
          <div className="player-progress-head">
            <div>
              <strong>{t("leaguePlayerProgress")}</strong>
              <span>{t("leaguePlayerProgressHint")}</span>
            </div>
            <span className="muted">{history.length}</span>
          </div>
          {history.length === 0 ? (
            <p className="empty-note">{t("leaguePlayerNoHistory")}</p>
          ) : (
            <>
              <div className="player-progress-summary">
                <div>
                  <span>{t("leaguePlayerStart")}</span>
                  <strong>
                    #{first?.rank} · {first?.points} {t("pointsColumn")}
                  </strong>
                  <small>
                    {first?.startsAt
                      ? formatShortDate(first.startsAt, lang)
                      : first?.dayId}
                  </small>
                </div>
                <span className="player-progress-arrow">→</span>
                <div>
                  <span>{t("leaguePlayerNow")}</span>
                  <strong>
                    #{last?.rank ?? row.rank} · {last?.points ?? row.points}{" "}
                    {t("pointsColumn")}
                  </strong>
                  <small>
                    {(last?.startsAt
                      ? formatShortDate(last.startsAt, lang)
                      : last?.dayId) ?? ""}
                  </small>
                </div>
              </div>
              <div className="player-progress-chart">
                {history.map((point: LeagueRankingHistoryPoint) => {
                  const height = Math.max(
                    8,
                    Math.round((point.points / maxPoints) * 110),
                  );
                  return (
                    <div
                      className="player-progress-col"
                      key={point.dayId}
                      title={`${point.startsAt ? formatShortDate(point.startsAt, lang) : point.dayId} · #${point.rank} · ${point.points} ${t("pointsColumn")}`}
                    >
                      <span className="progress-points">{point.points}</span>
                      <div className="progress-bar-track">
                        <div
                          className="progress-bar-fill"
                          style={{ height: `${height}px` }}
                        />
                      </div>
                      <span className="progress-rank">#{point.rank}</span>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
