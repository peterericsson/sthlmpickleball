import { Link } from "react-router-dom";
import { eventPlace, leagueName } from "../events";
import { formatEventDate, useI18n } from "../i18n";
import { leagueOpen, leagues } from "../leagues";
import { useSiteData } from "../siteData";
import { publicUrl } from "../publicUrl";
import { paths } from "../routes";
import { UpcomingEvent } from "../UpcomingEvent";

function isUpcoming(league: (typeof leagues)[number], playedDates: Set<string>) {
  return Boolean(league.nextEvent) && !playedDates.has(`${league.id}:${league.nextEvent?.date}`);
}

export function HomePage() {
  const { t, lang } = useI18n();
  const { events, played, sessionNumber } = useSiteData();
  const playedDates = new Set(events.map(({ sunday }) => `${sunday.league}:${sunday.date}`));
  const upcoming = leagues.filter((league) => isUpcoming(league, playedDates));

  return (
    <div className="stack">
      <header className="home-hero">
        <img src={publicUrl("sthlm-pickleball-logo.svg")} alt="STHLM Pickleball" />
        <p>{t("homeLead")}</p>
        <Link className="button" to={paths.ranking}>
          {t("seeRanking")}
        </Link>
      </header>

      <nav className="league-jump" aria-label={t("leagues")}>
        {leagues.map((league) => {
          const body = (
            <>
              <span className="bar" />
              <strong>{league.name}</strong>
              <span className="level">{league.level}</span>
            </>
          );
          if (!leagueOpen(league, played)) {
            return (
              <span key={league.id} className={`is-disabled league-${league.id}`} aria-disabled="true">
                {body}
              </span>
            );
          }
          return (
            <Link key={league.id} to={paths.league(league.id)} className={`league-${league.id}`}>
              {body}
            </Link>
          );
        })}
      </nav>

      {upcoming.length > 0 && (
        <section className="stack">
          <h2 className="home-title">{t("upcoming")}</h2>
          <div className="upcoming">
            {upcoming.map((league) => (
              <article key={league.id} className={`panel upcoming-card league-${league.id}`}>
                <UpcomingEvent league={league} heading="home" />
              </article>
            ))}
          </div>
        </section>
      )}

      <section className="stack">
        <h2 className="home-title">{t("latestEvents")}</h2>
        <div className="result-cards">
          {events.map(({ sunday, pools }) => {
            const place = eventPlace(sunday)?.summary;
            return (
              <Link key={sunday.id} className="result-card" to={paths.result(sunday.id)} state={{ back: paths.home }}>
                <header>
                  <div>
                    <strong>{t("session", { n: sessionNumber(sunday.league, sunday.date) })}</strong>
                    <p>
                      {formatEventDate(sunday.date, lang)}
                      {place ? ` · ${place}` : ""}
                    </p>
                  </div>
                  <span className={`event-league league-${sunday.league}`}>{leagueName(sunday.league)}</span>
                </header>
                <div className="podiums">
                  {pools.map((pool) => (
                    <div key={pool.pool}>
                      <h3>{pool.label}</h3>
                      <ol>
                        {pool.rows.slice(0, 3).map((row, index) => (
                          <li key={row.name}>
                            <span>{index + 1}</span>
                            <span>{row.name}</span>
                            <span>
                              {row.wins}–{row.losses}
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
