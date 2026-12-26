import { useCallback } from "react";
import { Link } from "react-router-dom";
import { fetchClubHome } from "../api";
import { useApp } from "../app-context";
import { EventCard } from "../EventCard";
import { formatEventDateRange, isTeamFormat } from "../format";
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

export function ClubHome() {
  const { t, lang } = useI18n();
  const { slug, token, withKey, leaguesPath, eventsPath, documentsPath, playPath, tvPath } =
    useApp();
  const load = useCallback(
    (signal: AbortSignal) => fetchClubHome(slug, token, signal),
    [slug, token],
  );
  const { data, error, refresh } = useApi(load, 10000);

  if (!data) {
    return (
      <PageShell>
        {error ? <PageError error={error} onRetry={refresh} /> : <LoadingPanel />}
      </PageShell>
    );
  }

  const { club, events } = data;
  const now = Date.now();
  const liveEvent = events.find((event) => event.play?.status === "live");
  const upcoming = events
    .filter((event) => !event.cancelled && Date.parse(event.endsAt) >= now)
    .sort((a, b) => a.startsAt.localeCompare(b.startsAt));

  return (
    <PageShell club={club}>
      <section className="club-hero">
        <div className="club-cover">
          {club.coverUrl ? (
            <img className="club-cover-img" src={club.coverUrl} alt="" />
          ) : null}
          <div className="club-cover-shade" />
          {!club.coverUrl && club.slogan ? (
            <span className="club-cover-slogan">{club.slogan}</span>
          ) : null}
          <div className="club-logo-wrap">
            <ClubLogo club={club} size="lg" />
          </div>
        </div>
        <div className="club-hero-body">
          <span className="eyebrow">{t("home")} · STHLM Pickleball Club</span>
          <h1>{club.name}</h1>
          {club.slogan ? <p className="hero-slogan">{club.slogan}</p> : null}
          {club.about ? (
            <p className="hero-about">{club.about}</p>
          ) : null}
          <div className="hero-actions">
            <Link to={withKey(eventsPath)} className="btn btn-primary">
              {t("allEvents")}
            </Link>
            <Link to={withKey(leaguesPath)} className="btn btn-secondary">
              {t("leagues")}
            </Link>
            <Link to={withKey(documentsPath)} className="btn btn-secondary">
              {t("documents")}
            </Link>
            {liveEvent?.play ? (
              <Link
                to={withKey(playPath(liveEvent.play.sessionId))}
                className="btn btn-secondary"
              >
                {t("liveNow")} →
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      {liveEvent?.play ? (
        <section className="section" style={{ marginTop: 22 }}>
          <div className="live-spotlight">
            <div className="live-spotlight-copy">
              <div className="btn-row">
                <PlayStatusPill status={liveEvent.play.status} />
                <span className="eyebrow">{liveEvent.title}</span>
              </div>
              <h2>{liveEvent.play.name}</h2>
              <div className="spotlight-meta">
                <span className="event-play-link">
                  <FormatIcon formatId={liveEvent.play.formatId} />
                  {liveEvent.play.formatLabel}
                </span>
                <span>
                  {liveEvent.play.entrantCount}{" "}
                  {isTeamFormat(liveEvent.play.formatId)
                    ? lang === "sv"
                      ? "lag"
                      : "teams"
                    : lang === "sv"
                      ? "spelare"
                      : "players"}
                </span>
                <span>{formatEventDateRange(liveEvent.startsAt, liveEvent.endsAt, lang)}</span>
              </div>
            </div>
            <div className="btn-row">
              <Link
                to={withKey(playPath(liveEvent.play.sessionId))}
                className="btn btn-primary"
              >
                {t("viewPlay")}
              </Link>
              <Link
                to={withKey(tvPath(liveEvent.play.sessionId))}
                className="btn btn-secondary tv-mode-link"
              >
                {t("viewTv")}
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <div className="section-head">
        <div>
          <span className="eyebrow">{t("events")}</span>
          <h2>{t("upcoming")}</h2>
        </div>
        <Link to={withKey(eventsPath)} className="text-link">
          {t("allEvents")} →
        </Link>
      </div>
      {upcoming.length > 0 ? (
        <div className="card-grid">
          {upcoming.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <p className="empty-note">{t("noEvents")}</p>
      )}
    </PageShell>
  );
}
