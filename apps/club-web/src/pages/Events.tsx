import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchClubHome, type PublicEventSummary } from "../api";
import { useApp } from "../app-context";
import { EventCard } from "../EventCard";
import { useI18n } from "../i18n";
import { LoadingPanel, PageError, PageShell } from "../ui";
import { useApi } from "../useApi";

type EventFilter = "all" | "tournament" | "league" | "social";

export function EventsPage() {
  const { t } = useI18n();
  const { slug, token, withKey, homePath } = useApp();
  const [filter, setFilter] = useState<EventFilter>("all");
  const load = useCallback(
    (signal: AbortSignal) => fetchClubHome(slug, token, signal),
    [slug, token],
  );
  const { data, error, refresh } = useApi(load, 10000);

  const grouped = useMemo(() => {
    if (!data) {
      return { upcoming: [] as PublicEventSummary[], past: [] as PublicEventSummary[], upcomingCount: 0 };
    }
    const now = Date.now();
    const matchesFilter = (event: PublicEventSummary) => {
      if (filter === "all") return true;
      if (filter === "tournament") return event.eventType === "tournament";
      if (filter === "league") return event.eventType === "league";
      return (
        event.eventType === "social" ||
        event.eventType === "club_night" ||
        !event.eventType
      );
    };
    const filtered = data.events.filter(matchesFilter);
    const upcoming = filtered
      .filter((event) => Date.parse(event.endsAt) >= now)
      .sort((a, b) => a.startsAt.localeCompare(b.startsAt));
    const past = filtered
      .filter((event) => Date.parse(event.endsAt) < now)
      .sort((a, b) => b.startsAt.localeCompare(a.startsAt));
    return {
      upcoming,
      past,
      upcomingCount: data.events.filter(
        (event) => Date.parse(event.endsAt) >= now,
      ).length,
    };
  }, [data, filter]);

  if (!data) {
    return (
      <PageShell>
        {error ? <PageError error={error} onRetry={refresh} /> : <LoadingPanel />}
      </PageShell>
    );
  }

  const filters: { key: EventFilter; label: string }[] = [
    { key: "all", label: t("allFilter") },
    { key: "tournament", label: t("tournamentsFilter") },
    { key: "league", label: t("leagueDaysFilter") },
    { key: "social", label: t("socialFilter") },
  ];
  const count = grouped.upcoming.length + grouped.past.length;

  return (
    <PageShell club={data.club}>
      <Link to={withKey(homePath)} className="breadcrumb">
        ← {t("backHome")}
      </Link>
      <div className="page-hero">
        <span className="eyebrow">STHLM Pickleball Club</span>
        <h1>{t("events")}</h1>
        <p className="muted">{t("upcomingEvents")}</p>
      </div>
      <div className="tab-row">
        <div className="tabs" role="tablist" aria-label={t("events")}>
          {filters.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={filter === item.key}
              className={filter === item.key ? "tab active" : "tab"}
              onClick={() => setFilter(item.key)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      {count === 0 ? (
        <p className="empty-note">{t("noEvents")}</p>
      ) : (
        <>
          {grouped.upcoming.length > 0 ? (
            <>
              <div className="section-head">
                <h2>{t("upcomingEvents")}</h2>
                <span className="muted">{grouped.upcoming.length}</span>
              </div>
              <div className="card-grid">
                {grouped.upcoming.map((event) => (
                  <EventCard key={event.id} event={event} club={data.club} />
                ))}
              </div>
            </>
          ) : null}
          {grouped.past.length > 0 ? (
            <>
              <div className="section-head">
                <h2>{t("past")}</h2>
                <span className="muted">{grouped.past.length}</span>
              </div>
              <div className="card-grid">
                {grouped.past.map((event) => (
                  <EventCard key={event.id} event={event} club={data.club} />
                ))}
              </div>
            </>
          ) : null}
        </>
      )}
    </PageShell>
  );
}
