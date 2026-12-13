import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { drawFor } from "./draws";
import { formatDay, formatWeekday, useI18n } from "./i18n";
import { useSiteData } from "./siteData";
import type { LeagueProfile } from "./leagues";
import { paths } from "./routes";

export function UpcomingEvent({
  league,
  heading,
  actions,
}: {
  league: LeagueProfile;
  heading: "home" | "league";
  actions?: ReactNode;
}) {
  const { t, lang } = useI18n();
  const { sessionNumber } = useSiteData();
  const event = league.nextEvent;
  if (!event) return null;
  const draw = drawFor(event.date);
  const priceCopy = {
    guest: { label: t("priceGuest"), note: t("priceGuestNote") },
    member: { label: t("priceMember"), note: t("priceMemberNote") },
  };

  return (
    <>
      {heading === "home" ? (
        <>
          <span className="bar" />
          <p className="kicker">{league.name}</p>
          <h3>
            <Link to={paths.league(league.id)}>{formatDay(event.date, lang)}</Link>
          </h3>
          <p className="upcoming-place">
            {t("session", { n: sessionNumber(league.id, event.date) })} · {formatWeekday(event.date, lang)}
            {league.place ? ` · ${league.place.summary}` : ""}
          </p>
        </>
      ) : (
        <>
          <p className="kicker">
            {t("nextEvent")} · {t("session", { n: sessionNumber(league.id, event.date) })}
          </p>
          <h2>{formatDay(event.date, lang)}</h2>
          <p className="lede">{formatWeekday(event.date, lang)}</p>
        </>
      )}
      <dl className="event-facts">
        <div>
          <dt>{t("pool")}</dt>
          <dd>{event.pool}</dd>
        </div>
        <div>
          <dt>{t("finals")}</dt>
          <dd>{event.finals}</dd>
        </div>
        <div>
          <dt>{t("format")}</dt>
          <dd>{event.format}</dd>
        </div>
        <div>
          <dt>{t("pools")}</dt>
          <dd>{t("poolsText")}</dd>
        </div>
        <div>
          <dt>{t("max")}</dt>
          <dd>{t("playersCount", { n: event.maxPlayers })}</dd>
        </div>
        {event.prices.map((price) => (
          <div key={price.id}>
            <dt>{priceCopy[price.id].label}</dt>
            <dd>
              {price.amount}
              <span className="detail">{priceCopy[price.id].note}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="note">{t("finalsNote")}</p>
      <p className="note">{t("registerMessenger")}</p>
      <div className="actions">
        {draw ? (
          <Link className="button" to={paths.draw(draw.id)}>
            {t("drawLink")}
          </Link>
        ) : null}
        <Link className="button" to={paths.signup}>
          {t("signupButton")}
        </Link>
        {actions}
      </div>
    </>
  );
}
