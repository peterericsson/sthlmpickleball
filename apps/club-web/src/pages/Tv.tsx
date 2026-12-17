import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  fetchClubHome,
  fetchClubPlay,
  type PublicClub,
  type PublicMatch,
  type PublicPlay,
} from "../api";
import { useApp } from "../app-context";
import {
  formatUpdated,
  localizeBracketLabel,
  matchSides,
  placeholderText,
} from "../format";
import { useI18n } from "../i18n";
import {
  clubThemeStyle,
  ClubLogo,
  FormatIcon,
  MatchCard,
  MedalistsCard,
  PlayStatusPill,
  StandingsTable,
} from "../ui";
import { useApi } from "../useApi";

type TvViewKey = "matches" | "standings" | "playoff" | "medals";
type TvView = { key: TvViewKey; label: string };

export function TvScreen() {
  const { sessionId: routeSessionId } = useParams();
  const { slug, token } = useApp();
  const homeLoad = useCallback(
    (signal: AbortSignal) => fetchClubHome(slug, token, signal),
    [slug, token],
  );
  const home = useApi(homeLoad, 15000);
  const sessionId =
    routeSessionId ||
    home.data?.events.find((event) => event.play)?.play?.sessionId ||
    "";
  const playLoad = useMemo<
    ((signal: AbortSignal) => Promise<{ club: PublicClub; play: PublicPlay }>) | null
  >(
    () =>
      sessionId
        ? (signal: AbortSignal) => fetchClubPlay(slug, sessionId, token, signal)
        : null,
    [slug, sessionId, token],
  );
  const play = useApi(playLoad, 4000);

  if (!play.data) {
    return (
      <div className="tv-shell tv-center" style={clubThemeStyle(home.data?.club)}>
        {play.error ? (
          <div className="error-panel">
            <h2>TV</h2>
            <p>{play.error.message}</p>
          </div>
        ) : (
          <div className="loading-panel">
            <span className="spinner" />
            <span>Loading…</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <TvContent
      club={home.data?.club}
      play={play.data.play}
      finishedAt={play.lastUpdated}
    />
  );
}

function TvContent({
  club,
  play,
  finishedAt,
}: {
  club?: PublicClub;
  play: PublicPlay;
  finishedAt: Date | null;
}) {
  const { t, lang } = useI18n();
  const [now, setNow] = useState(() => new Date());
  const [index, setIndex] = useState(0);
  const lockedView = useMemo(() => {
    const value = new URLSearchParams(window.location.search).get("view");
    return value === "matches" ||
      value === "standings" ||
      value === "playoff" ||
      value === "medals"
      ? (value as TvViewKey)
      : null;
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const views = useMemo<TvView[]>(() => {
    const list: TvView[] = [
      { key: "matches", label: t("matches") },
      { key: "standings", label: t("standings") },
    ];
    if (play.playoff && play.playoff.stages.length > 0) {
      list.push({ key: "playoff", label: t("playoffs") });
    }
    const medals = play.playoff?.medalists;
    if (
      play.playoff &&
      (play.playoff.allComplete ||
        medals?.gold ||
        medals?.silver ||
        medals?.bronze)
    ) {
      list.push({ key: "medals", label: t("medalists") });
    }
    return list;
  }, [play, t]);

  const viewKey = views.map((view) => view.key).join(",");
  useEffect(() => {
    setIndex(0);
    if (views.length < 2 || lockedView) {
      return;
    }
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % views.length);
    }, 12000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewKey, lockedView]);

  const activeView = lockedView
    ? (views.find((view) => view.key === lockedView) ?? views[0]!)
    : (views[index % views.length] ?? views[0]!);

  const clock = new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Europe/Stockholm",
  }).format(now);

  return (
    <div className="tv-shell" style={clubThemeStyle(club)}>
      <header className="tv-header">
        <div className="tv-brand">
          <ClubLogo club={club} size="md" />
          <div>
            <span className="tv-club">{club?.name ?? "STHLM Pickleball Club"}</span>
            <span className="tv-event">{play.name}</span>
          </div>
        </div>
        <div className="tv-play-meta">
          <FormatIcon formatId={play.formatId} />
          <span>{play.formatLabel}</span>
          <PlayStatusPill status={play.status} />
        </div>
        <div className="tv-clock">
          <strong>{clock}</strong>
          <span>{t("updated")} {formatUpdated(finishedAt?.toISOString() ?? play.updatedAt, lang)}</span>
        </div>
      </header>

      <main className="tv-stage">
        {activeView.key === "matches" ? <TvMatches play={play} /> : null}
        {activeView.key === "standings" ? <TvStandings play={play} /> : null}
        {activeView.key === "playoff" ? <TvPlayoff play={play} /> : null}
        {activeView.key === "medals" && play.playoff ? (
          <section className="tv-view">
            <div className="tv-view-head">
              <h1>{t("medalists")}</h1>
            </div>
            <div className="tv-medals">
              <MedalistsCard medalists={play.playoff.medalists} large />
            </div>
          </section>
        ) : null}
      </main>

      <footer className="tv-footer">
        <div className="tv-dots">
          {views.map((view) => (
            <span
              key={view.key}
              className={
                activeView.key === view.key ? "tv-dot active" : "tv-dot"
              }
            >
              <i />
              {view.label}
            </span>
          ))}
        </div>
        <div className="tv-progress-track">
          <span
            key={`${activeView.key}-${index}`}
            className={lockedView ? "tv-progress locked" : "tv-progress"}
          />
        </div>
      </footer>
    </div>
  );
}

type TvMatchEntry = {
  pool?: string;
  poolId?: number;
  match: PublicMatch;
};

function tvRoundNumbers(play: PublicPlay): number[] {
  const numbers = new Set<number>();
  for (const pool of play.pools) {
    for (const round of pool.rounds) {
      numbers.add(round.round);
    }
  }
  return [...numbers].sort((a, b) => a - b);
}

function tvMatchesInRound(play: PublicPlay, roundNumber: number): TvMatchEntry[] {
  const entries: TvMatchEntry[] = [];
  for (const pool of play.pools) {
    const round = pool.rounds.find((item) => item.round === roundNumber);
    for (const match of round?.matches ?? []) {
      entries.push({
        pool: play.pools.length > 1 ? pool.name : undefined,
        poolId: pool.id,
        match,
      });
    }
  }
  return entries;
}

/** First round that still has any incomplete match in any pool. */
function activeTvRoundNumber(play: PublicPlay): number | null {
  const numbers = tvRoundNumbers(play);
  if (numbers.length === 0) {
    return null;
  }
  for (const roundNumber of numbers) {
    const matches = tvMatchesInRound(play, roundNumber);
    if (matches.some(({ match }) => match.status !== "complete")) {
      return roundNumber;
    }
  }
  return numbers[numbers.length - 1] ?? null;
}

function nextTvRoundNumber(
  play: PublicPlay,
  activeRound: number | null,
): number | null {
  const numbers = tvRoundNumbers(play);
  if (activeRound == null) {
    return numbers[0] ?? null;
  }
  return numbers.find((roundNumber) => roundNumber > activeRound) ?? null;
}

function TvMatches({ play }: { play: PublicPlay }) {
  const { t, lang } = useI18n();
  const activeRound = activeTvRoundNumber(play);
  const matches = activeRound == null ? [] : tvMatchesInRound(play, activeRound);
  const upcomingRound = nextTvRoundNumber(play, activeRound);
  const upcomingMatches =
    upcomingRound == null ? [] : tvMatchesInRound(play, upcomingRound);
  const roundLabel = activeRound == null ? "" : `${t("round")} ${activeRound}`;
  const denseMatches = matches.length > 2;
  const poolGroups =
    play.pools.length > 1
      ? play.pools
          .map((pool) => ({
            pool,
            matches: matches.filter((entry) => entry.poolId === pool.id),
          }))
          .filter((group) => group.matches.length > 0)
      : null;

  return (
    <section className="tv-view">
      <div className="tv-matches-layout">
        <div className="tv-matches-main">
          <div className="tv-view-head">
            <h1>{t("matches")}</h1>
            <span>{roundLabel}</span>
          </div>
          {matches.length > 0 ? (
            poolGroups ? (
              <div
                className={`tv-match-grid tv-pool-grid${denseMatches ? " tv-match-grid-dense" : ""}`}
                style={{
                  gridTemplateColumns: `repeat(${poolGroups.length}, minmax(0, 1fr))`,
                }}
              >
                {poolGroups.map((group) => (
                  <div className="tv-pool-column" key={group.pool.id}>
                    {group.matches.map(({ pool, poolId, match }) => (
                      <TvMatchCard
                        key={`${poolId ?? ""}-${match.matchId}`}
                        match={match}
                        pool={pool}
                      />
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <div
                className={`tv-match-grid${matches.length === 1 ? " tv-match-grid-single" : ""}${denseMatches ? " tv-match-grid-dense" : ""}`}
              >
                {matches.map(({ pool, poolId, match }) => (
                  <TvMatchCard
                    key={`${poolId ?? ""}-${match.matchId}`}
                    match={match}
                    pool={pool}
                  />
                ))}
              </div>
            )
          ) : (
            <p className="empty-note">{t("noMatches")}</p>
          )}
        </div>

        <div className="tv-upcoming-column">
          <div className="tv-view-head tv-upcoming-head">
            <h1>{t("upcomingRound")}</h1>
            <span>
              {upcomingRound == null
                ? t("noMoreRounds")
                : `${t("round")} ${upcomingRound}`}
            </span>
          </div>
          <aside
            className={`tv-upcoming${upcomingMatches.length > 3 ? " tv-upcoming-dense" : ""}`}
          >
            {upcomingMatches.length > 0 ? (
              <ul className="tv-upcoming-list">
                {upcomingMatches.map(({ pool, poolId, match }) => {
                  const { labelA, labelB } = matchSides(match);
                  const a =
                    match.sideA.length > 0
                      ? labelA
                      : match.placeholderA
                        ? placeholderText(match.placeholderA, lang)
                        : "";
                  const b =
                    match.sideB.length > 0
                      ? labelB
                      : match.placeholderB
                        ? placeholderText(match.placeholderB, lang)
                        : "";
                  if (!a || !b) {
                    return null;
                  }
                  return (
                    <li
                      className="tv-upcoming-item"
                      key={`${upcomingRound ?? ""}-${poolId ?? ""}-${match.matchId}`}
                    >
                      <div className="tv-upcoming-meta">
                        {pool ? (
                          <span className="tv-pool-pill">{pool}</span>
                        ) : null}
                        <span>
                          {t("court")} {match.court}
                        </span>
                      </div>
                      <div className="tv-upcoming-teams">
                        <span>{a}</span>
                        <span className="tv-upcoming-vs">
                          {lang === "sv" ? "mot" : "vs"}
                        </span>
                        <span>{b}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </aside>
        </div>
      </div>
    </section>
  );
}

function TvMatchCard({
  match,
  pool,
}: {
  match: PublicMatch;
  pool?: string;
}) {
  const { t, lang } = useI18n();
  const { labelA, labelB } = matchSides(match);
  const a =
    match.sideA.length > 0
      ? labelA
      : match.placeholderA
        ? placeholderText(match.placeholderA, lang)
        : "";
  const b =
    match.sideB.length > 0
      ? labelB
      : match.placeholderB
        ? placeholderText(match.placeholderB, lang)
        : "";
  const winner = match.winnerSide;
  const complete = match.status === "complete";
  if (!a || !b) {
    return null;
  }
  return (
    <article className={`tv-match-card tv-match-${match.status}`}>
      <header>
        {pool ? <span className="tv-pool-pill">{pool}</span> : null}
        <span>
          {t("court")} {match.court}
        </span>
        {match.label ? (
          <span>{localizeBracketLabel(match, lang)}</span>
        ) : null}
        <span className={`tv-match-status tv-match-status-${match.status}`}>
          {match.status === "complete"
            ? t("roundComplete")
            : match.status === "open"
              ? t("matchOpen")
              : t("matchPending")}
        </span>
      </header>
      <div className={`tv-match-side${winner === "A" ? " winner" : complete ? " loser" : ""}`}>
        <span>{a}</span>
        <strong>{match.scoreA ?? "–"}</strong>
      </div>
      <div className={`tv-match-side${winner === "B" ? " winner" : complete ? " loser" : ""}`}>
        <span>{b}</span>
        <strong>{match.scoreB ?? "–"}</strong>
      </div>
    </article>
  );
}

function TvStandings({ play }: { play: PublicPlay }) {
  const { t } = useI18n();
  return (
    <section className="tv-view">
      <div className="tv-view-head">
        <h1>{t("standings")}</h1>
        <span>{t("poolPlay")}</span>
      </div>
      <div className={play.pools.length > 1 ? "tv-standings-grid" : "tv-standings-single"}>
        {play.pools.map((pool) => (
          <div className="tv-standings-pool" key={pool.id}>
            <h2>{pool.name}</h2>
            <StandingsTable rows={pool.standings} compact />
          </div>
        ))}
      </div>
    </section>
  );
}

function TvPlayoff({ play }: { play: PublicPlay }) {
  const { t, lang } = useI18n();
  const playoff = play.playoff;
  if (!playoff) {
    return (
      <section className="tv-view">
        <div className="tv-view-head">
          <h1>{t("playoffs")}</h1>
        </div>
        <p className="empty-note">{t("noPlayoff")}</p>
      </section>
    );
  }
  return (
    <section className="tv-view">
      <div className="tv-view-head">
        <h1>{t("playoffs")}</h1>
        <span>{playoff.stages.map((stage) => t(stage.titleKey)).join(" · ")}</span>
      </div>
      <div className="tv-bracket">
        {playoff.stages.map((stage) => (
          <div className="tv-bracket-column" key={stage.key}>
            <h2>{t(stage.titleKey)}</h2>
            <div className="tv-bracket-matches">
              {stage.matches.map((match) => (
                <MatchCard
                  key={match.matchId}
                  match={match}
                  compact
                  label={localizeBracketLabel(match, lang)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
