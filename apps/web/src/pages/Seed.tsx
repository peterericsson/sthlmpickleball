import { useParams } from "react-router-dom";
import { BackLink } from "../BackLink";
import { formatDay, useI18n } from "../i18n";
import { paths } from "../routes";
import { useSiteData } from "../siteData";

export function SeedPage() {
  const { id } = useParams();
  const { sundays, sessionNumber } = useSiteData();
  const { t, lang } = useI18n();
  const event = sundays.find((sunday) => sunday.id === id && sunday.seed);

  if (!event?.seed) return <p className="status">{t("seedMissing")}</p>;

  return (
    <div className="stack">
      <BackLink to={paths.home}>{t("navHome")}</BackLink>
      <header className="page-head">
        <p className="kicker">{t("session", { n: sessionNumber(event.league, event.date) })}</p>
        <h1>{formatDay(event.date, lang)}</h1>
        <p className="lead">{t("seedTitle")}</p>
      </header>
      <div className="seed-grid">
        {event.seed.pools.map((pool) => (
          <section className="panel" key={pool.pool}>
            <h2>{pool.pool === "a" ? t("poolATitle") : t("poolBTitle")}</h2>
            <ol className="seed-list">
              {pool.players.map((player, index) => (
                <li key={player.name}>
                  <span>{index + 1}</span>
                  <strong>{player.name}</strong>
                  {player.direct ? <em>{t("qualified")}</em> : null}
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
