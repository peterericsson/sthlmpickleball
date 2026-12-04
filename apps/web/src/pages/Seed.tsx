import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "react-router-dom";
import type { SeedPool } from "@sthlm/ranking";
import { BackLink } from "../BackLink";
import { formatDay, useI18n } from "../i18n";
import { paths } from "../routes";
import { useSiteData } from "../siteData";

type SeedView = {
  date: string;
  league: string;
  seed: { pools: SeedPool[] };
};

function endpoint() {
  const configured = import.meta.env.VITE_SEED_URL;
  return typeof configured === "string" && configured.length > 0 ? configured : "/api/seed";
}

export function SeedPage() {
  const { id } = useParams();
  const { sessionNumber } = useSiteData();
  const { t, lang } = useI18n();
  const [code, setCode] = useState("");
  const [event, setEvent] = useState<SeedView | null>(null);
  const [wrong, setWrong] = useState(false);
  const [missing, setMissing] = useState(false);
  const date = id && /^\d{4}-\d{2}-\d{2}$/.test(id) ? id : "";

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
    try {
      const response = await fetch(endpoint(), {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ date: id, code }),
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
