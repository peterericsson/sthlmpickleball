import { useNavigate } from "react-router-dom";
import { LeagueJump } from "../LeagueJump";
import { formatDay, useI18n } from "../i18n";
import { leagues } from "../leagues";
import { paths } from "../routes";
import { useSiteData } from "../siteData";

export function RankingPage() {
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const { ranking, sessionNumber } = useSiteData();
  const league = leagues.find((item) => item.id === "red") ?? leagues[0];
  const winner = ranking.medalists[0];
  const nextDate = league.nextEvent?.date;

  function openPlayer(name: string) {
    navigate(`${paths.history}?spelare=${encodeURIComponent(name)}&fran=ranking`);
  }

  return (
    <div className="stack">
      <LeagueJump current={league.id} />

      <header className="page-head">
        <h1>Ranking · {league.name}</h1>
        <p>
          {t("rankingLead", {
            players: ranking.players.length,
            sundays: ranking.sundayCount,
            matches: ranking.playerMatchCount,
          })}
        </p>
      </header>

      {winner && nextDate && (
        <section className="panel qualified">
          <h2>{winner.name}</h2>
          <p>
            {t("qualifiedLine", {
              fromRound: sessionNumber(league.id, winner.date),
              fromDate: formatDay(winner.date, lang),
              toRound: sessionNumber(league.id, nextDate),
              toDate: formatDay(nextDate, lang),
            })}
          </p>
        </section>
      )}

      <div className="table-wrap panel">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>{t("player")}</th>
              <th className="col-extra">{t("sundays")}</th>
              <th className="col-extra">{t("attendance")}</th>
              <th>{t("matches")}</th>
              <th>W–L</th>
              <th>{t("winPct")}</th>
              <th className="col-extra">{t("balls")}</th>
              <th>{t("points")}</th>
            </tr>
          </thead>
          <tbody>
            {ranking.players.map((row) => (
              <tr
                key={row.name}
                className="player-row"
                tabIndex={0}
                onClick={() => openPlayer(row.name)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") openPlayer(row.name);
                }}
              >
                <td>{row.rank}</td>
                <td>{row.name}</td>
                <td className="col-extra">{row.sundays}</td>
                <td className="col-extra">{row.showedUp}%</td>
                <td>{row.played}</td>
                <td>
                  {row.wins}–{row.losses}
                </td>
                <td>{row.winPct}%</td>
                <td className="col-extra">{row.pointsWonPct}%</td>
                <td className="points">{row.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
