import { Link } from "react-router-dom";
import type { PublicClub, PublicEventSummary } from "./api";
import { useApp } from "./app-context";
import { formatEventTime, formatShortDate } from "./format";
import { useI18n } from "./i18n";
import { ClubLogo, FormatIcon, PlayStatusPill } from "./ui";

type EventLabeler = (key: "tournament" | "eventKindLeague" | "eventKindSocial" | "eventKindClubNight" | "singlesLabel" | "doublesLabel") => string;

export function eventKindLabel(
  event: Pick<PublicEventSummary, "eventType" | "playType">,
  t: EventLabeler,
): string {
  if (event.eventType === "tournament") {
    const kind =
      event.playType === "singles"
        ? t("singlesLabel")
        : event.playType === "doubles"
          ? t("doublesLabel")
          : "";
    return kind ? `${t("tournament")} · ${kind}` : t("tournament");
  }
  if (event.eventType === "league") {
    const kind =
      event.playType === "singles"
        ? t("singlesLabel")
        : event.playType === "doubles"
          ? t("doublesLabel")
          : "";
    return kind ? `${t("eventKindLeague")} · ${kind}` : t("eventKindLeague");
  }
  if (event.eventType === "club_night") {
    return t("eventKindClubNight");
  }
  return t("eventKindSocial");
}

export function EventStatusBadge({ event }: { event: PublicEventSummary }) {
  const { t } = useI18n();
  if (event.cancelled) {
    return <PlayStatusPill cancelled />;
  }
  if (event.play) {
    return <PlayStatusPill status={event.play.status} />;
  }
  const end = new Date(event.endsAt).getTime();
  if (!Number.isNaN(end) && end < Date.now()) {
    return <span className="status-pill status-finished">{t("past")}</span>;
  }
  return <span className="status-pill status-setup">{t("upcoming")}</span>;
}

export function EventCard({
  event,
  club,
}: {
  event: PublicEventSummary;
  club?: PublicClub | null;
}) {
  const { t, lang } = useI18n();
  const { withKey, eventPath, playPath } = useApp();
  const mediaUrl = event.imageUrl?.trim() || club?.coverUrl?.trim() || "";
  const showEntries =
    event.entriesCount != null &&
    (event.eventType === "tournament" ||
      event.eventType === "league" ||
      event.entriesCount > 0);
  return (
    <article className="event-card">
      <div className="event-card-media">
        {mediaUrl ? (
          <img className="event-card-media-img" src={mediaUrl} alt="" />
        ) : null}
        <div className="event-card-media-shade" />
        <div className="event-card-club-logo">
          <ClubLogo club={club} size="sm" />
        </div>
      </div>
      <div className="event-card-top">
        <span className="event-date">
          {formatShortDate(event.startsAt, lang)} · {formatEventTime(event.startsAt, lang)}
        </span>
        <span className="event-card-badges">
          <span className={`event-kind-pill kind-${event.eventType ?? "social"}`}>
            {eventKindLabel(event, t)}
          </span>
          <EventStatusBadge event={event} />
        </span>
      </div>
      <h3>
        <Link to={withKey(eventPath(event.id))}>{event.title}</Link>
      </h3>
      {event.description ? (
        <p className="event-description">{event.description}</p>
      ) : null}
      <div className="event-meta">
        <span>{event.place}</span>
        {showEntries ? (
          <span>
            {event.entriesCount}{" "}
            {event.entryMode === "teams"
              ? t("teams").toLowerCase()
              : t("players").toLowerCase()}
          </span>
        ) : null}
        {event.courts ? <span>{event.courts} {lang === "sv" ? "banor" : "courts"}</span> : null}
        {event.maxPlayers ? (
          <span>{event.maxPlayers} {lang === "sv" ? "platser" : "spots"}</span>
        ) : null}
      </div>
      <div className="event-play-row">
        {event.play ? (
          <>
            <span className="event-play-link">
              <FormatIcon formatId={event.play.formatId} />
              {event.play.formatLabel}
            </span>
            <Link
              to={withKey(playPath(event.play.sessionId))}
              className="btn btn-primary btn-sm"
            >
              {t("viewPlay")}
            </Link>
          </>
        ) : (
          <Link
            to={withKey(eventPath(event.id))}
            className="text-link"
          >
            {t("viewEvent")} →
          </Link>
        )}
      </div>
    </article>
  );
}
