import { Link } from "react-router-dom";
import type { PublicEventSummary } from "./api";
import { useApp } from "./app-context";
import { formatEventTime, formatShortDate } from "./format";
import { useI18n } from "./i18n";
import { FormatIcon, PlayStatusPill } from "./ui";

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
  return <span className="status-pill status-upcoming">{t("upcoming")}</span>;
}

export function EventCard({
  event,
}: {
  event: PublicEventSummary;
}) {
  const { t, lang } = useI18n();
  const { withKey, eventPath, playPath } = useApp();
  const mediaUrl = event.imageUrl?.trim() || "";
  const showEntries =
    event.entriesCount != null &&
    (event.eventType === "tournament" ||
      event.eventType === "league" ||
      event.entriesCount > 0);
  const facts = [
    showEntries
      ? `${event.entriesCount} ${
          event.entryMode === "teams"
            ? t("teams").toLowerCase()
            : t("players").toLowerCase()
        }`
      : null,
    event.courts
      ? `${event.courts} ${lang === "sv" ? "banor" : "courts"}`
      : null,
    event.maxPlayers
      ? `${event.maxPlayers} ${lang === "sv" ? "platser" : "spots"}`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");
  return (
    <article className="event-card">
      <div className="event-card-media">
        {mediaUrl ? (
          <>
            <img className="event-card-media-img" src={mediaUrl} alt="" />
            <div className="event-card-media-shade" />
          </>
        ) : null}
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
      <div className="event-meta">
        <span className="event-meta-place">{event.place}</span>
        <span className="event-meta-facts">{facts || "\u00A0"}</span>
      </div>
      <div className="event-play-row">
        <span className="event-play-link">
          {event.play ? (
            <>
              <FormatIcon formatId={event.play.formatId} />
              {event.play.formatLabel}
            </>
          ) : null}
        </span>
        <Link
          to={withKey(
            event.play
              ? playPath(event.play.sessionId)
              : eventPath(event.id),
          )}
          className="text-link"
        >
          {event.play ? t("viewPlay") : t("viewEvent")} →
        </Link>
      </div>
    </article>
  );
}
