import { useState } from "react";
import { useParams } from "react-router-dom";
import { BackLink } from "../BackLink";
import { drawFor } from "../draws";
import { formatDay, useI18n } from "../i18n";
import { leagues } from "../leagues";
import { paths } from "../routes";
import { useSiteData } from "../siteData";

export function DrawPage() {
  const { id } = useParams();
  const { lang, t } = useI18n();
  const { sessionNumber } = useSiteData();
  const draw = id ? drawFor(id) : undefined;
  const [poolId, setPoolId] = useState<"a" | "b">("a");

  if (!draw) {
    return (
      <div className="stack narrow">
        <header className="page-head">
          <BackLink to={paths.home}>{t("navHome")}</BackLink>
          <h1>{t("eventMissing")}</h1>
        </header>
      </div>
    );
  }

  const league = leagues.find((item) => item.id === draw.league);
  const pool = draw.pools.find((item) => item.id === poolId) ?? draw.pools[0];
  const rounds = [...new Set(pool.matches.map((match) => match.round))];

  return (
    <div className="stack">
      <header className="page-head">
        <BackLink to={paths.home}>{t("navHome")}</BackLink>
        <p className="kicker">
          {t("session", { n: sessionNumber(draw.league, draw.date) })}
          {league ? ` · ${league.name}` : ""}
        </p>
        <h1>{formatDay(draw.date, lang)}</h1>
        <p>{t("drawCourts")}</p>
      </header>

      <div className="pool-tabs" role="tablist" aria-label={t("poolsLabel")}>
        {draw.pools.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={item.id === pool.id}
            onClick={() => setPoolId(item.id)}
          >
            {item.id === "a" ? t("poolATitle") : t("poolBTitle")}
          </button>
        ))}
      </div>

      <section className="panel">
        <h2>{pool.id === "a" ? t("poolATitle") : t("poolBTitle")}</h2>
        <ol className="draw-names">
          {pool.players.map((name, index) => (
            <li key={name}>
              <span>{index + 1}</span>
              {name}
            </li>
          ))}
        </ol>
      </section>

      {rounds.map((round) => (
        <section className="round" key={round}>
          <h3>{t("round", { n: round })}</h3>
          <div className="match-grid">
            {pool.matches
              .filter((match) => match.round === round)
              .map((match) => (
                <article className="match-card" key={`${match.round}-${match.court}`}>
                  <p className="match-court">{t("court", { n: match.court })}</p>
                  <div className="match-side">
                    <span>
                      {match.home[0]} / {match.home[1]}
                    </span>
                  </div>
                  <div className="match-side">
                    <span>
                      {match.away[0]} / {match.away[1]}
                    </span>
                  </div>
                </article>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
