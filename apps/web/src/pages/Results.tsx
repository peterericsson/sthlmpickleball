import { type EventPool, type ListedMatch, type PoolRow } from "@sthlm/ranking";
import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { BackLink } from "../BackLink";
import { EventList } from "../EventList";
import { LeagueJump } from "../LeagueJump";
import { eventPlace, leagueName } from "../events";
import { formatEventDate, useI18n } from "../i18n";
import { leagues } from "../leagues";
import { useSiteData } from "../siteData";
import { paths } from "../routes";

function side(names: string[]) {
  return names.join(" / ");
}

function diff(row: PoolRow) {
  const n = row.pf - row.pa;
  if (n > 0) return `+${n}`;
  if (n < 0) return `−${Math.abs(n)}`;
  return "0";
}

function winPct(row: PoolRow) {
  const played = row.wins + row.losses;
  if (played === 0) return 0;
  return Math.round((row.wins / played) * 100);
}

function rounds(matches: ListedMatch[]) {
  const groups: { round: number; matches: ListedMatch[] }[] = [];
  for (const match of matches) {
    const last = groups[groups.length - 1];
    if (!last || last.round !== match.round) groups.push({ round: match.round, matches: [match] });
    else last.matches.push(match);
  }
  return groups;
}

function poolSlot(pool: string): "a" | "b" {
  if (pool === "d2" || pool === "pool-2" || pool === "pool-b") return "b";
  return "a";
}

export function ResultsPage() {
  const { t } = useI18n();
  const { events } = useSiteData();
  const league = leagues.find((item) => item.id === "red") ?? leagues[0];
  const rows = events.filter((event) => event.sunday.league === league.id);

  return (
    <div className="stack">
      <LeagueJump current={league.id} />
      <header className="page-head">
        <h1>
          {t("results")} · {league.name}
        </h1>
        <p>{t("resultsLead")}</p>
      </header>
      <EventList items={rows} back={paths.results} showLeague />
    </div>
  );
}

function PoolPanel({ pool }: { pool: EventPool }) {
  const { t } = useI18n();

  return (
    <section className="panel">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>{t("player")}</th>
                  <th>W–L</th>
                  <th>{t("resultWinPct")}</th>
                  <th className="col-extra">{t("for")}</th>
                  <th className="col-extra">{t("against")}</th>
                  <th>+/−</th>
                </tr>
              </thead>
              <tbody>
                {pool.rows.map((row, index) => (
                  <tr key={row.name}>
                    <td>{index + 1}</td>
                    <td>{row.name}</td>
                    <td>
                      {row.wins}–{row.losses}
                    </td>
                    <td>{winPct(row)}%</td>
                    <td className="col-extra">{row.pf}</td>
                    <td className="col-extra">{row.pa}</td>
                    <td>{diff(row)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="matches-block">
            <h3>{t("matches")}</h3>
            {rounds(pool.matches).map((group) => (
              <div key={group.round} className="round">
                <h4>{t("round", { n: group.round })}</h4>
                <div className="match-grid">
                  {group.matches.map((match) => (
                    <article key={`${match.round}-${match.team1.join("-")}-${match.score1}`} className="match-card">
                      <div className={match.score1 > match.score2 ? "match-side win" : "match-side"}>
                        <span>{side(match.team1)}</span>
                        <strong>{match.score1}</strong>
                      </div>
                      <div className={match.score2 > match.score1 ? "match-side win" : "match-side"}>
                        <span>{side(match.team2)}</span>
                        <strong>{match.score2}</strong>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
    </section>
  );
}

function backTarget(value: unknown) {
  if (value === paths.home || value === paths.results) return value;
  if (value === "/resultat") return paths.results;
  if (typeof value === "string" && /^\/leagues\/[a-z]+$/.test(value)) return value;
  if (typeof value === "string" && /^\/ligor\/[a-z]+$/.test(value)) return paths.league(value.slice("/ligor/".length));
  return paths.results;
}

function backLabel(to: string, home: string, results: string) {
  if (to === paths.home) return home;
  if (to.startsWith("/leagues/")) return leagueName(to.slice("/leagues/".length));
  return results;
}

export function ResultEventPage() {
  const { id } = useParams();
  const { t, lang } = useI18n();
  const { events, sessionNumber } = useSiteData();
  const location = useLocation();
  const back = backTarget((location.state as { back?: unknown } | null)?.back);
  const label = backLabel(back, t("navHome"), t("results"));
  const event = events.find((item) => item.sunday.id === id);
  const [slot, setSlot] = useState<"a" | "b">("a");

  useEffect(() => {
    setSlot("a");
  }, [id]);

  if (!event) {
    return (
      <div className="stack narrow">
        <header className="page-head">
          <BackLink to={back}>{label}</BackLink>
          <h1>{t("eventMissing")}</h1>
        </header>
      </div>
    );
  }

  const { sunday, pools } = event;
  const poolA = pools.find((pool) => poolSlot(pool.pool) === "a");
  const poolB = pools.find((pool) => poolSlot(pool.pool) === "b");
  const active = slot === "b" ? poolB : poolA;

  return (
    <div className="stack">
      <header className="page-head">
        <BackLink to={back}>{label}</BackLink>
        <p className="kicker">
          {t("session", { n: sessionNumber(sunday.league, sunday.date) })} · {leagueName(sunday.league)}
        </p>
        <h1>{formatEventDate(sunday.date, lang)}</h1>
        {eventPlace(sunday) && <p>{eventPlace(sunday)?.summary}</p>}
      </header>

      <div className="pool-tabs" role="tablist" aria-label={t("poolsLabel")}>
        <button type="button" role="tab" aria-selected={slot === "a"} onClick={() => setSlot("a")}>
          Pool A
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={slot === "b"}
          aria-disabled={!poolB}
          disabled={!poolB}
          onClick={() => poolB && setSlot("b")}
        >
          Pool B
        </button>
      </div>

      {active && <PoolPanel pool={active} />}
    </div>
  );
}
