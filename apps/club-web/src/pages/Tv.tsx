import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  fetchClubHome,
  fetchClubPlay,
  type PublicClub,
  type PublicMatch,
  type PublicPlay,
  type PublicPool,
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

type TvViewKind = "pool" | "playoff" | "medals";
type TvView = {
  key: string;
  label: string;
  kind: TvViewKind;
  pool?: PublicPool;
};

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
    if (!value) return null;
    // Legacy links from the old separate matches/standings views.
    if (value === "matches" || value === "standings") return "pool-1";
    return value;
  }, []);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const views = useMemo<TvView[]>(() => {
    const hasPlayoff = Boolean(
      play.playoff && play.playoff.stages.length > 0,
    );
    if (hasPlayoff) {
      const list: TvView[] = [
        { key: "playoff", label: t("playoffs"), kind: "playoff" },
      ];
      const medals = play.playoff?.medalists;
      if (
        play.playoff &&
        (play.playoff.allComplete ||
          medals?.gold ||
          medals?.silver ||
          medals?.bronze)
      ) {
        list.push({ key: "medals", label: t("medalists"), kind: "medals" });
      }
      return list;
    }
    return play.pools.map((pool) => ({
      key: `pool-${pool.id}`,
      label: pool.name,
      kind: "pool" as const,
      pool,
    }));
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
    ? (views.find((view) => view.key === lockedView) ?? views[0])
    : (views[index % views.length] ?? views[0]);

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
        {activeView?.kind === "pool" && activeView.pool ? (
          <TvPoolView pool={activeView.pool} />
        ) : null}
        {activeView?.kind === "playoff" ? <TvPlayoff play={play} /> : null}
        {activeView?.kind === "medals" && play.playoff ? (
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
        {views.length > 1 ? (
          <div className="tv-dots">
            {views.map((view) => (
              <span
                key={view.key}
                className={
                  activeView?.key === view.key ? "tv-dot active" : "tv-dot"
                }
              >
                <i />
                {view.label}
              </span>
            ))}
          </div>
        ) : null}
        {views.length > 1 ? (
          <div className="tv-progress-track">
            <span
              key={`${activeView?.key ?? ""}-${index}`}
              className={lockedView ? "tv-progress locked" : "tv-progress"}
            />
          </div>
        ) : null}
      </footer>
    </div>
  );
}

type TvUpcomingEntry = {
  round: number;
  match: PublicMatch;
};

function tvUpcomingEntries(pool: PublicPool): TvUpcomingEntry[] {
  const roundNumbers = [...new Set(pool.rounds.map((round) => round.round))].sort(
    (first, second) => first - second,
  );
  const currentRound = roundNumbers.find((roundNumber) => {
    const round = pool.rounds.find((item) => item.round === roundNumber);
    return round?.matches.some((match) => match.status !== "complete") ?? false;
  });
  if (currentRound == null) {
    return [];
  }
  const nextRound = roundNumbers.find((roundNumber) => roundNumber > currentRound);
  const includedRounds = new Set(
    nextRound == null ? [currentRound] : [currentRound, nextRound],
  );
  return pool.rounds
    .filter((round) => includedRounds.has(round.round))
    .flatMap((round) =>
      round.matches
        .filter((match) => match.status !== "complete")
        .map((match) => ({ round: round.round, match })),
    )
    .sort(
      (first, second) =>
        first.round - second.round || first.match.court - second.match.court,
    );
}

function TvPoolView({ pool }: { pool: PublicPool }) {
  const { t, lang } = useI18n();
  const upcoming = tvUpcomingEntries(pool);
  const currentRound = upcoming[0]?.round;
  const firstRound = upcoming[0]?.round;
  const lastRound = upcoming[upcoming.length - 1]?.round;
  const roundRange =
    firstRound == null
      ? t("noMoreRounds")
      : lastRound == null || firstRound === lastRound
        ? `${t("round")} ${firstRound}`
        : `${t("round")} ${firstRound}–${lastRound}`;
  return (
    <section className="tv-view">
      <div className="tv-pool-layout">
        <div className="tv-pool-column tv-pool-standings-column">
          <div className="tv-view-head">
            <h1>{`${pool.name} - ${t("standings")}`}</h1>
          </div>
          <div className="tv-pool-panel">
            <StandingsTable rows={pool.standings} compact />
          </div>
        </div>

        <div className="tv-pool-column tv-upcoming-column">
          <div className="tv-view-head tv-upcoming-head">
            <h1>{t("upcomingRound")}</h1>
            <span>{roundRange}</span>
          </div>
          <aside
            className={`tv-upcoming${upcoming.length > 3 ? " tv-upcoming-dense" : ""}${upcoming.length > 6 ? " tv-upcoming-compact" : ""}`}
          >
            {upcoming.length > 0 ? (
              <ul className="tv-upcoming-list">
                {upcoming.map(({ round, match }) => {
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
                  const isCurrentRound = round === currentRound;
                  return (
                    <li className="tv-upcoming-item" key={match.matchId}>
                      <div className="tv-upcoming-teams">
                        <span>{a}</span>
                        <span className="tv-upcoming-vs">
                          {lang === "sv" ? "mot" : "vs"}
                        </span>
                        <span>{b}</span>
                      </div>
                      <div className="tv-upcoming-meta">
                        <span className="tv-upcoming-badge tv-upcoming-round">
                          {t("round")} {round}
                        </span>
                        <span
                          className={`tv-upcoming-status${isCurrentRound ? " is-open" : ""}`}
                        >
                          {isCurrentRound ? t("roundOpen") : t("setup")}
                        </span>
                        <span className="tv-upcoming-badge tv-upcoming-court">
                          {match.courtName?.trim() ||
                            `${t("court")} ${match.court}`}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="empty-note">{t("noMoreRounds")}</p>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}

function tvBracketMark(match: PublicMatch, lang: "sv" | "en"): string | undefined {
  if (match.isBronze || match.stage === "bronze") {
    return lang === "sv" ? "Brons" : "Bronze";
  }
  if (match.stage === "final") {
    return lang === "sv" ? "Guld" : "Gold";
  }
  if (match.stage === "semifinal") {
    return lang === "sv" ? "Semifinal" : "Semifinal";
  }
  if (match.stage === "quarterfinal") {
    return lang === "sv" ? "Kvartsfinal" : "Quarterfinal";
  }
  return localizeBracketLabel(match, lang);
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
        {playoff.stages.map((stage, stageIndex) => {
          const isFinalStage = stageIndex === playoff.stages.length - 1;
          return (
            <div
              className={`tv-bracket-column${isFinalStage ? " tv-bracket-column-final" : ""}`}
              key={stage.key}
            >
              <h2>{t(stage.titleKey)}</h2>
              <div
                className={`tv-bracket-matches${isFinalStage ? " tv-bracket-matches-final" : ""}`}
              >
                {stage.matches.map((match) => {
                  const isBronze = match.isBronze || match.stage === "bronze";
                  return (
                    <MatchCard
                      key={match.matchId}
                      match={match}
                      compact
                      label={tvBracketMark(match, lang)}
                      className={
                        isFinalStage
                          ? isBronze
                            ? "tv-bracket-bronze"
                            : "tv-bracket-final"
                          : undefined
                      }
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
