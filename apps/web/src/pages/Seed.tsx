import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "react-router-dom";
import type { SeededPlayer, SeedPool } from "@sthlm/ranking";
import { BackLink } from "../BackLink";
import { formatDay, useI18n } from "../i18n";
import { paths } from "../routes";
import { seedDate } from "../seedPath";
import { useSiteData } from "../siteData";

type SeedView = {
  date: string;
  league: string;
  seed: { pools: SeedPool[] };
};

function formatNum(value: number) {
  return value.toFixed(2);
}

function endpoint() {
  const configured = import.meta.env.VITE_SEED_URL;
  return typeof configured === "string" && configured.length > 0 ? configured : "/api/seed";
}

export function SeedPage() {
  const { stamp } = useParams();
  const { sessionNumber } = useSiteData();
  const { t, lang } = useI18n();
  const [code, setCode] = useState("");
  const [event, setEvent] = useState<SeedView | null>(null);
  const [wrong, setWrong] = useState(false);
  const [missing, setMissing] = useState(false);
  const date = seedDate(stamp);

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  async function submit(formEvent: FormEvent) {
    formEvent.preventDefault();
    setWrong(false);
    setMissing(false);
    if (!date) {
      setMissing(true);
      return;
    }
    try {
      const response = await fetch(endpoint(), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ date, code }),
      });
      if (response.status === 401) {
        setWrong(true);
        return;
      }
      if (!response.ok) {
        setMissing(true);
        return;
      }
      setEvent((await response.json()) as SeedView);
    } catch {
      setMissing(true);
    }
  }

  return (
    <div className="stack">
      <BackLink to={paths.home}>{t("navHome")}</BackLink>
      <header className="page-head">
        {date ? <p className="kicker">{t("session", { n: sessionNumber("red", date) })}</p> : null}
        <h1>{date ? formatDay(date, lang) : t("seedTitle")}</h1>
        <p className="lead">{t("seedTitle")}</p>
      </header>
      {event ? (
        <>
          <p className="panel seed-how">{t("seedHow")}</p>
          <SeedList event={event} />
        </>
      ) : (
        <form className="panel seed-gate" onSubmit={submit}>
          <p>{t("seedPrompt")}</p>
          <label>
            {t("seedCodeLabel")}
            <input
              name="code"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              value={code}
              onChange={(input) => setCode(input.target.value)}
            />
          </label>
          <button className="button" type="submit">
            {t("seedOpen")}
          </button>
          {wrong ? <p className="seed-wrong">{t("seedWrong")}</p> : null}
          {missing ? <p className="seed-wrong">{t("seedMissing")}</p> : null}
        </form>
      )}
    </div>
  );
}

function SeedList({ event }: { event: SeedView }) {
  const { t } = useI18n();
  const players = event.seed.pools.flatMap((pool) => pool.players);

  return (
    <div className="seed-grid">
      {event.seed.pools.map((pool) => (
        <section className="panel" key={pool.pool}>
          <h2>{pool.pool === "a" ? t("poolATitle") : t("poolBTitle")}</h2>
          <ol className="seed-list">
            {pool.players.map((player, index) => (
              <li key={player.name}>
                <span>{index + 1}</span>
                <strong>{player.name}</strong>
                <b className="seed-score">{player.seed == null ? "" : formatNum(player.seed)}</b>
                <p className="seed-why">
                  {player.direct ? <em>{t("qualified")}</em> : null}
                  <span>{reason(player, t)}</span>
                  {tie(player, players, t)}
                </p>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function reason(player: SeededPlayer, t: ReturnType<typeof useI18n>["t"]) {
  if (player.seed == null || player.weight == null) return t("seedUnranked");
  const sessions = t(player.sessions === 1 ? "seedSessionOne" : "seedSessionMany", { n: player.sessions });
  const weight = t("seedWeight", { weight: formatNum(player.weight) });
  if (player.sthlmRank == null) {
    return `${sessions} · ${weight}. ${t("seedNoSthlm")}. DUPR ${player.duprRank} = ${formatNum(player.seed)}`;
  }
  const math = `${formatNum(player.weight)} × ${player.sthlmRank} + ${formatNum(1 - player.weight)} × ${player.duprRank} = ${formatNum(player.seed)}`;
  const missing = player.duprMissing ? `. ${t("seedDuprMissing")}` : "";
  return `${sessions} · ${weight}. ${math}${missing}`;
}

function tie(player: SeededPlayer, players: SeededPlayer[], t: ReturnType<typeof useI18n>["t"]) {
  const other = players.find((row) => row.name !== player.name && row.seed != null && row.seed === player.seed);
  if (!other || player.sthlmPoints == null || other.sthlmPoints == null) return null;
  return <span>{t("seedTie", { name: other.name, points: player.sthlmPoints, other: other.sthlmPoints })}</span>;
}
