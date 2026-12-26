import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchClubPlay, type PublicPlay, type PublicPlayoff } from "../api";
import { useApp } from "../app-context";
import {
  currentRoundForRounds,
  formatUpdated,
  isTeamFormat,
  localizeBracketLabel,
  shortStandingName,
} from "../format";
import { useI18n } from "../i18n";
import {
  FormatIcon,
  LoadingPanel,
  MatchCard,
  MedalistsCard,
  PageError,
  PageShell,
  PlayStatusPill,
  StandingsTable,
} from "../ui";
import { useApi } from "../useApi";

export function PlayPage() {
  const { t } = useI18n();
  const { sessionId = "" } = useParams();
  const { slug, token, withKey, homePath, leaguesPath, eventsPath } = useApp();
  const load = useCallback(
    (signal: AbortSignal) => fetchClubPlay(slug, sessionId, token, signal),
    [slug, sessionId, token],
  );
  const { data, error, refresh } = useApi(load, 4000);

  if (!data) {
    return (
      <PageShell>
        {error ? <PageError error={error} onRetry={refresh} /> : <LoadingPanel />}
      </PageShell>
    );
  }

  return (
    <PageShell club={data.club}>
      <div className="back-link-row">
        <Link to={withKey(homePath)} className="breadcrumb" style={{ marginBottom: 0 }}>
          ← {t("backHome")}
        </Link>
        <Link to={withKey(eventsPath)} className="breadcrumb" style={{ marginBottom: 0 }}>
          {t("backEvents")}
        </Link>
        <Link to={withKey(leaguesPath)} className="breadcrumb" style={{ marginBottom: 0 }}>
          {t("leagues")}
        </Link>
      </div>
      <PlayContent play={data.play} />
    </PageShell>
  );
}

function PlayContent({ play }: { play: PublicPlay }) {
  const { t, lang } = useI18n();
  const { withKey, tvPath } = useApp();
  type PlayTab = "players" | "play" | "standings" | "playoff";
  const [tab, setTab] = useState<PlayTab>("players");
  const [poolId, setPoolId] = useState<number>(play.pools[0]?.id ?? 1);
  const [selectedRound, setSelectedRound] = useState<number | null>(null);

  const activePool =
    play.pools.find((pool) => pool.id === poolId) ?? play.pools[0] ?? null;
  const autoRound = activePool
    ? currentRoundForRounds(activePool.rounds)
    : null;
  const activeRound =
    selectedRound != null &&
    activePool?.rounds.some((round) => round.round === selectedRound)
      ? selectedRound
      : (autoRound ?? activePool?.rounds[0]?.round ?? null);
  const activeRoundData =
    activePool?.rounds.find((round) => round.round === activeRound) ?? null;

  const isTeamPlay = isTeamFormat(play.formatId);
  const activePoolNames = activePool
    ? new Set(activePool.standings.map((row) => row.name))
    : null;
  const poolTeams = activePoolNames
    ? play.teams.filter((team) => activePoolNames.has(team.name))
    : play.teams;
  const poolLabel =
    activePool && play.pools.length > 1 ? ` · ${activePool.name}` : "";
  const mainTabs: { key: PlayTab; label: string }[] = [
    { key: "players", label: isTeamPlay ? t("teams") : t("players") },
    { key: "play", label: t("poolPlay") },
    { key: "standings", label: t("standings") },
    { key: "playoff", label: t("playoffs") },
  ];
  const showPoolSlider = play.pools.length > 1 && tab !== "playoff";

  function choosePool(id: number) {
    setPoolId(id);
    setSelectedRound(null);
  }

  return (
    <>
      <section className="page-hero">
        <div className="play-hero">
          <div className="play-title-wrap">
            <FormatIcon formatId={play.formatId} />
            <div>
              <span className="eyebrow">{t("playName")}</span>
              <h1>{play.name}</h1>
              <div className="play-sub">
                <span>{play.formatLabel}</span>
                <span>
                  {play.entrantCount}{" "}
                  {isTeamPlay
                    ? lang === "sv"
                      ? "lag"
                      : "teams"
                    : lang === "sv"
                      ? "spelare"
                      : "players"}
                </span>
                <PlayStatusPill status={play.status} />
              </div>
            </div>
          </div>
          <div className="btn-row tv-mode-only">
            <Link
              to={withKey(tvPath(play.sessionId))}
              className="btn btn-secondary tv-mode-link"
            >
              {t("viewTv")}
            </Link>
          </div>
        </div>
      </section>

      <div className="tab-row">
        <div className="tabs" role="tablist" aria-label={t("playName")}>
          {mainTabs.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={tab === item.key}
              className={tab === item.key ? "tab active" : "tab"}
              onClick={() => setTab(item.key)}
            >
              {item.label}
              {item.key === "playoff" && play.playoff?.allComplete ? " · 🏆" : ""}
            </button>
          ))}
        </div>
        {showPoolSlider ? (
          <div className="tabs" role="tablist" aria-label={t("pool")}>
            {play.pools.map((pool) => (
              <button
                key={pool.id}
                type="button"
                role="tab"
                aria-selected={activePool?.id === pool.id}
                className={activePool?.id === pool.id ? "tab active" : "tab"}
                onClick={() => choosePool(pool.id)}
              >
                {pool.name}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="play-content">
        {tab === "players" ? (
          <section className="panel">
            <div className="panel-head">
              <h2>
                {isTeamPlay ? t("teams") : t("players")}
                {poolLabel}
              </h2>
              <small>{poolTeams.length}</small>
            </div>
            {poolTeams.length > 0 ? (
              <div className="roster-list">
                {poolTeams.map((team, index) => (
                  <div className="roster-row" key={team.id}>
                    <span className="roster-index">{index + 1}</span>
                    <span className="roster-name">
                      {shortStandingName(team.name)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-note">{t("noParticipants")}</p>
            )}
          </section>
        ) : null}

        {tab === "play" ? (
          <section className="panel">
            <div className="panel-head">
              <h2>
                {t("poolPlay")}
                {poolLabel}
              </h2>
              {activePool ? (
                <div className="tabs" role="tablist" aria-label={t("round")}>
                  {activePool.rounds.map((round) => (
                    <button
                      key={round.round}
                      type="button"
                      role="tab"
                      aria-selected={activeRound === round.round}
                      className={activeRound === round.round ? "tab active" : "tab"}
                      onClick={() => setSelectedRound(round.round)}
                    >
                      R-{round.round}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            {activeRoundData && activeRoundData.matches.length > 0 ? (
              <div className="match-grid">
                {activeRoundData.matches.map((match) => (
                  <MatchCard key={match.matchId} match={match} />
                ))}
              </div>
            ) : (
              <p className="empty-note">{t("noMatches")}</p>
            )}
          </section>
        ) : null}

        {tab === "standings" ? (
          <section className="panel">
            <div className="panel-head">
              <h2>
                {t("standings")}
                {poolLabel}
              </h2>
              <small>{t("poolPlay")}</small>
            </div>
            {activePool ? (
              <StandingsTable rows={activePool.standings} />
            ) : (
              <p className="empty-note">{t("noStandings")}</p>
            )}
          </section>
        ) : null}

        {tab === "playoff" ? <PlayoffPanel playoff={play.playoff} /> : null}
      </div>

      {play.updatedAt ? (
        <p className="updated-line">
          {t("updated")} {formatUpdated(play.updatedAt, lang)}
        </p>
      ) : null}
    </>
  );
}

function PlayoffPanel({ playoff }: { playoff: PublicPlayoff | null }) {
  const { t, lang } = useI18n();
  const [selectedStage, setSelectedStage] = useState<string | null>(null);

  if (!playoff || playoff.stages.length === 0) {
    return (
      <section className="panel">
        <div className="panel-head">
          <h2>{t("playoffs")}</h2>
        </div>
        <p className="empty-note">{t("noPlayoff")}</p>
      </section>
    );
  }

  const defaultStage = playoff.allComplete
    ? "medallists"
    : (playoff.stages.find((stage) => !stage.allComplete)?.key ??
      playoff.stages[0]?.key ??
      "medallists");
  const validSelected =
    selectedStage == null
      ? null
      : selectedStage === "medallists"
        ? playoff.allComplete
          ? "medallists"
          : null
        : playoff.stages.some((stage) => stage.key === selectedStage)
          ? selectedStage
          : null;
  const activeKey = validSelected ?? defaultStage;
  const activeStage =
    activeKey === "medallists"
      ? null
      : (playoff.stages.find((stage) => stage.key === activeKey) ?? null);

  const tabs = [
    ...playoff.stages.map((stage) => ({
      key: stage.key,
      label: t(stage.titleKey),
    })),
    ...(playoff.allComplete
      ? [{ key: "medallists", label: t("medalists") }]
      : []),
  ];

  return (
    <section className="panel">
      <div className="panel-head">
        <h2>{t("playoffs")}</h2>
        <PlayStatusPill status={playoff.status} />
      </div>

      {tabs.length > 1 ? (
        <div className="tabs" role="tablist" aria-label={t("playoffs")}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={activeKey === tab.key}
              className={activeKey === tab.key ? "tab active" : "tab"}
              onClick={() => setSelectedStage(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      ) : null}

      <div style={{ marginTop: 16 }}>
        {activeKey === "medallists" ? (
          <MedalistsCard medalists={playoff.medalists} />
        ) : activeStage ? (
          activeStage.matches.length > 0 ? (
            <div className="match-grid">
              {activeStage.matches.map((match) => (
                <MatchCard
                  key={match.matchId}
                  match={match}
                  label={localizeBracketLabel(match, lang)}
                />
              ))}
            </div>
          ) : (
            <p className="empty-note">{t("noMatches")}</p>
          )
        ) : null}
      </div>
    </section>
  );
}
