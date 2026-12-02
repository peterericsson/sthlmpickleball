import { Link } from "react-router-dom";
import { eventPlace, leagueName, winnerLine, type ListedEvent } from "./events";
import { formatEventDate, useI18n } from "./i18n";
import { paths } from "./routes";
import { useSiteData } from "./siteData";

export function EventList({
  items,
  back,
  showLeague = false,
}: {
  items: ListedEvent[];
  back: string;
  showLeague?: boolean;
}) {
  const { lang, t } = useI18n();
  const { sessionNumber } = useSiteData();

  return (
    <ul className="event-list">
      {items.map(({ sunday, pools }) => {
        const place = eventPlace(sunday)?.summary;
        return (
          <li key={sunday.id}>
            <Link to={paths.result(sunday.id)} state={{ back }}>
              <span>
                <strong>
                  {t("session", { n: sessionNumber(sunday.league, sunday.date) })} · {formatEventDate(sunday.date, lang)}
                </strong>
                {place && <span className="event-place">{place}</span>}
                <span className="event-meta">
                  {showLeague && (
                    <span className={`event-league league-${sunday.league}`}>{leagueName(sunday.league)}</span>
                  )}
                  {winnerLine(pools)}
                </span>
              </span>
              <span className="event-go" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
