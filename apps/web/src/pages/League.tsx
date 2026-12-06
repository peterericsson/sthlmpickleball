import { Link, useParams } from "react-router-dom";
import { BackLink } from "../BackLink";
import { EventList } from "../EventList";
import { useI18n } from "../i18n";
import { OrganizerCard } from "../OrganizerCard";
import { leagues } from "../leagues";
import { useSiteData } from "../siteData";
import { organizerById } from "../people";
import { paths } from "../routes";
import { UpcomingEvent } from "../UpcomingEvent";

export function LeaguePage() {
  const { id } = useParams();
  const { t } = useI18n();
  const { events } = useSiteData();
  const league = leagues.find((item) => item.id === id);

  if (!league) {
    return (
      <div className="stack narrow">
        <header className="page-head">
          <BackLink to={paths.home}>{t("navHome")}</BackLink>
          <h1>{t("leagueMissing")}</h1>
        </header>
      </div>
    );
  }

  const rows = events.filter((event) => event.sunday.league === league.id);
  const nextPlayed = rows.some((event) => event.sunday.date === league.nextEvent?.date);
  const back = paths.league(league.id);
  const lead = organizerById(league.lead);

  return (
    <div className={`stack league-block league-${league.id}`}>
      <header className="page-head">
        <BackLink to={paths.home}>{t("navHome")}</BackLink>
        <p className="kicker">{league.level}</p>
        <h1>{league.name}</h1>
      </header>

      <section className="panel">
        {lead ? (
          <OrganizerCard person={lead} role={t("responsibleFor", { name: league.name })} />
        ) : (
          <>
            <p className="kicker">{t("responsible")}</p>
            <p>{t("notAssignedSentence")}</p>
          </>
        )}
      </section>

      {(league.nextEvent && !nextPlayed) || league.place ? (
        <div className="facts">
          {league.nextEvent && !nextPlayed && (
            <article className="panel next-event">
              <UpcomingEvent
                league={league}
                heading="league"
                actions={
                  rows.length > 0 ? (
                    <Link className="button button-quiet" to={paths.ranking}>
                      {t("seeRanking")}
                    </Link>
                  ) : null
                }
              />
            </article>
          )}
          {league.place && (
            <article className="panel place">
              <p className="kicker">{t("place")}</p>
              <h2>{league.place.name}</h2>
              <p>
                {league.place.lines.map((line, index) => (
                  <span key={line}>
                    {index > 0 && <br />}
                    {line}
                  </span>
                ))}
              </p>
            </article>
          )}
        </div>
      ) : null}

      {rows.length > 0 ? (
        <section className="stack">
          <h2>{t("results")}</h2>
          <EventList items={rows} back={back} />
        </section>
      ) : (
        <article className="panel">
          <p>{t("notStarted")}</p>
        </article>
      )}
    </div>
  );
}
