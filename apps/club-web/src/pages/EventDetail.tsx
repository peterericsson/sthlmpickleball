import { useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchClubEvent } from "../api";
import { useApp } from "../app-context";
import { EventStatusBadge, eventKindLabel } from "../EventCard";
import { formatEventDate, formatEventTime, isTeamFormat } from "../format";
import { useI18n } from "../i18n";
import {
  ClubLogo,
  FormatIcon,
  LoadingPanel,
  PageError,
  PageShell,
  PlayStatusPill,
} from "../ui";
import { useApi } from "../useApi";

export function EventDetailPage() {
  const { t, lang } = useI18n();
  const { eventId = "" } = useParams();
  const { slug, token, withKey, homePath, eventsPath, leaguePath, playPath, tvPath } = useApp();
  const load = useCallback(
    (signal: AbortSignal) => fetchClubEvent(slug, eventId, token, signal),
    [slug, eventId, token],
  );
  const { data, error, refresh } = useApi(load, 10000);

  if (!data) {
    return (
      <PageShell>
        {error ? <PageError error={error} onRetry={refresh} /> : <LoadingPanel />}
      </PageShell>
    );
  }

  const event = data.event;
  const play = event.play;
  const entries = event.entries ?? [];
  const showEntries =
    event.eventType === "tournament" ||
    event.eventType === "league" ||
    entries.length > 0;

  return (
    <PageShell club={data.club}>
      <div className="back-link-row">
        <Link to={withKey(homePath)} className="breadcrumb" style={{ marginBottom: 0 }}>
          ← {t("backHome")}
        </Link>
        <Link to={withKey(eventsPath)} className="breadcrumb" style={{ marginBottom: 0 }}>
          {t("backEvents")}
        </Link>
      </div>

      <section className="page-hero event-detail-hero">
        <div className="event-detail-banner">
          {event.imageUrl ? (
            <img
              className="event-detail-banner-img"
              src={event.imageUrl}
              alt=""
            />
          ) : data.club.coverUrl ? (
            <img
              className="event-detail-banner-img"
              src={data.club.coverUrl}
              alt=""
            />
          ) : null}
          <div className="event-detail-banner-shade" />
          <div className="event-detail-club-logo">
            <ClubLogo club={data.club} size="lg" />
          </div>
        </div>
        <div className="event-detail-hero-body">
          <div className="page-hero-row">
            <div>
              <span className="eyebrow">{eventKindLabel(event, t)}</span>
              <h1>{event.title}</h1>
            </div>
            <EventStatusBadge event={event} />
          </div>
          {event.description ? <p className="hero-about">{event.description}</p> : null}
          {event.eventType === "league" && event.leagueId ? (
            <div className="hero-actions">
              <Link
                to={withKey(leaguePath(event.leagueId))}
                className="btn btn-secondary btn-sm"
              >
                {t("viewLeague")} →
              </Link>
            </div>
          ) : null}
          <div className="event-facts">
            <div className="fact">
              <span className="fact-label">{t("date")}</span>
              <span className="fact-value">
                {formatEventDate(event.startsAt, lang)}
                <br />
                {formatEventTime(event.startsAt, lang)}–{formatEventTime(event.endsAt, lang)}
              </span>
            </div>
            <div className="fact">
              <span className="fact-label">{t("place")}</span>
              <span className="fact-value">{event.place}</span>
            </div>
            {event.courts ? (
              <div className="fact">
                <span className="fact-label">{lang === "sv" ? "Banor" : "Courts"}</span>
                <span className="fact-value">{event.courts}</span>
              </div>
            ) : null}
            {event.maxPlayers ? (
              <div className="fact">
                <span className="fact-label">{lang === "sv" ? "Platser" : "Spots"}</span>
                <span className="fact-value">{event.maxPlayers}</span>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {showEntries ? (
        <>
          <div className="section-head">
            <div>
              <span className="eyebrow">{t("roster")}</span>
              <h2>
                {event.entryMode === "teams" ? t("teams") : t("players")}
              </h2>
            </div>
            <span className="muted">{entries.length}</span>
          </div>
          {entries.length === 0 ? (
            <p className="empty-note">{t("noParticipants")}</p>
          ) : (
            <div className="roster-card-grid">
              {entries.map((entry, index) => (
                <div className="roster-card" key={entry.id}>
                  <span className="roster-card-index">{index + 1}</span>
                  <div className="roster-card-names">
                    {entry.players.map((player, playerIndex) => (
                      <span key={`${entry.id}-${playerIndex}`}>{player}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      ) : null}

      {play ? (
        <>
          <div className="section-head">
            <div>
              <span className="eyebrow">{t("playName")}</span>
              <h2>{play.name}</h2>
            </div>
            <PlayStatusPill status={play.status} />
          </div>

          <div className="live-spotlight">
            <div className="live-spotlight-copy">
              <div className="spotlight-meta">
                <span className="event-play-link">
                  <FormatIcon formatId={play.formatId} />
                  {play.formatLabel}
                </span>
                <span>
                  {play.entrantCount}{" "}
                  {isTeamFormat(play.formatId)
                    ? lang === "sv"
                      ? "lag"
                      : "teams"
                    : lang === "sv"
                      ? "spelare"
                      : "players"}
                </span>
              </div>
              <h2>{play.name}</h2>
            </div>
            <div className="btn-row">
              <Link
                to={withKey(playPath(play.sessionId))}
                className="btn btn-primary"
              >
                {t("viewPlay")}
              </Link>
              <Link
                to={withKey(tvPath(play.sessionId))}
                className="btn btn-secondary"
              >
                {t("viewTv")}
              </Link>
            </div>
          </div>

          {!showEntries || entries.length === 0 ? (
            <>
              <div className="section-head">
                <div>
                  <span className="eyebrow">{t("roster")}</span>
                  <h2>{isTeamFormat(play.formatId) ? t("teams") : t("players")}</h2>
                </div>
                <span className="muted">{play.teams.length}</span>
              </div>
              <div className="roster-card-grid">
                {play.teams.map((team, index) => (
                  <div className="roster-card" key={team.id}>
                    <span className="roster-card-index">{index + 1}</span>
                    <div className="roster-card-names">
                      {team.players.map((player) => (
                        <span key={player}>{player}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : null}
        </>
      ) : event.eventType === "tournament" || event.eventType === "league" ? null : (
        <div className="panel" style={{ marginTop: 22 }}>
          <p className="empty-note">{t("noPlay")}</p>
        </div>
      )}
    </PageShell>
  );
}
