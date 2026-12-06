import { rankingHistory, type RankingSnapshot } from "@sthlm/ranking";
import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { BackLink } from "../BackLink";
import { formatDay, useI18n } from "../i18n";
import { paths } from "../routes";
import { useSiteData } from "../siteData";

type ProgressRow = {
  date: string;
  rank: number;
  points: number;
  wins: number;
  losses: number;
  played: boolean;
  change: number | null;
};

function seriesFor(snapshots: RankingSnapshot[], name: string): ProgressRow[] {
  const rows: ProgressRow[] = [];
  let seen = 0;
  let previousRank: number | null = null;
  for (const snapshot of snapshots) {
    const player = snapshot.players.find((row) => row.name === name);
    if (!player) continue;
    rows.push({
      date: snapshot.date,
      rank: player.rank,
      points: player.points,
      wins: player.wins,
      losses: player.losses,
      played: player.sundays > seen,
      change: previousRank == null ? null : previousRank - player.rank,
    });
    seen = player.sundays;
    previousRank = player.rank;
  }
  return rows;
}

function moveText(change: number | null, debut: string) {
  if (change == null) return debut;
  if (change > 0) return `+${change}`;
  if (change < 0) return `−${Math.abs(change)}`;
  return "0";
}

export function HistoryPage() {
  const { t, lang } = useI18n();
  const { sundays } = useSiteData();
  const [params, setParams] = useSearchParams();
  const snapshots = useMemo(
    () => rankingHistory(sundays.filter((sunday) => sunday.matches.length > 0)),
    [sundays],
  );
  const latest = snapshots.at(-1)?.date ?? "";
  const requested = params.get("datum");
  const date = snapshots.some((snapshot) => snapshot.date === requested) ? requested! : latest;
  const snapshot = snapshots.find((item) => item.date === date) ?? snapshots.at(-1);
  const playerName = params.get("spelare");
  const series = playerName ? seriesFor(snapshots, playerName) : [];

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  function showSunday(nextDate: string) {
    const next = new URLSearchParams(params);
    next.delete("spelare");
    if (nextDate === latest) next.delete("datum");
    else next.set("datum", nextDate);
    setParams(next);
  }

  function showPlayer(name: string) {
    const next = new URLSearchParams(params);
    next.set("spelare", name);
    setParams(next);
  }

  if (!snapshot) return null;

  if (playerName) {
    const fromRanking = params.get("fran") === "ranking";
    const worst = series.reduce((place, row) => Math.max(place, row.rank), 1);
    const best = series.reduce((place, row) => Math.min(place, row.rank), worst);
    const span = Math.max(1, worst - best);
    return (
      <div className="stack">
        <header className="page-head">
          <BackLink to={fromRanking ? paths.ranking : date === latest ? paths.history : `${paths.history}?datum=${date}`}>
            {fromRanking ? t("navRanking") : t("historyTitle")}
          </BackLink>
          <h1>{series.length > 0 ? playerName : t("historyMissing")}</h1>
        </header>
        {series.length > 0 ? (
          <>
            <section className="panel progress-panel" aria-label={playerName}>
              <ol className="progress">
                {series.map((row) => (
                  <li key={row.date}>
                    <span className="progress-rank">{row.rank}</span>
                    <span className="progress-track">
                      <span
                        className="progress-bar"
                        style={{ height: `${Math.round(((worst - row.rank) / span) * 82 + 18)}%` }}
                      />
                    </span>
                    <span className="progress-date">{formatDay(row.date, lang)}</span>
                  </li>
                ))}
              </ol>
            </section>
            <div className="table-wrap panel history-table">
              <table>
                <thead>
                  <tr>
                    <th>{t("historyAsOf")}</th>
                    <th>{t("historyPlace")}</th>
                    <th>{t("historyMove")}</th>
                    <th>{t("points")}</th>
                    <th>W–L</th>
                    <th>{t("historyPlayed")}</th>
                  </tr>
                </thead>
                <tbody>
                  {[...series].reverse().map((row) => (
                    <tr key={row.date}>
                      <td>{formatDay(row.date, lang)}</td>
                      <td>{row.rank}</td>
                      <td className={row.change != null && row.change > 0 ? "move-up" : undefined}>
                        {moveText(row.change, t("historyDebut"))}
                      </td>
                      <td className="points">{row.points}</td>
                      <td>
                        {row.wins}–{row.losses}
                      </td>
                      <td>{row.played ? t("historyPlayed") : t("historySat")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : null}
      </div>
    );
  }

  return (
    <div className="stack">
      <header className="page-head">
        <h1>{t("historyTitle")}</h1>
        <p>{t("historyLead")}</p>
      </header>
      <label className="history-pick">
        <span>{t("historyAsOf")}</span>
        <select value={snapshot.date} onChange={(event) => showSunday(event.target.value)}>
          {[...snapshots].reverse().map((item) => (
            <option key={item.date} value={item.date}>
              {formatDay(item.date, lang)}
            </option>
          ))}
        </select>
      </label>
      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>{t("player")}</th>
              <th>{t("sundays")}</th>
              <th>{t("matches")}</th>
              <th>W–L</th>
              <th>{t("points")}</th>
            </tr>
          </thead>
          <tbody>
            {snapshot.players.map((row) => (
              <tr
                key={row.name}
                className="player-row"
                tabIndex={0}
                onClick={() => showPlayer(row.name)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") showPlayer(row.name);
                }}
              >
                <td>{row.rank}</td>
                <td>{row.name}</td>
                <td>{row.sundays}</td>
                <td>{row.played}</td>
                <td>
                  {row.wins}–{row.losses}
                </td>
                <td className="points">{row.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
