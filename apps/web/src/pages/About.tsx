import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useI18n } from "../i18n";
import { OrganizerCard } from "../OrganizerCard";
import { leagues } from "../leagues";
import { headOrganizerId, organizerById } from "../people";
import { SignupNote } from "../Signup";

export function AboutPage() {
  const { hash } = useLocation();
  const { t } = useI18n();
  const head = organizerById(headOrganizerId);

  useEffect(() => {
    if (hash !== "#signup" && hash !== "#anmalan") return;
    document.getElementById("signup")?.scrollIntoView({ block: "start" });
  }, [hash]);

  return (
    <div className="stack narrow">
      <header className="page-head">
        <h1>{t("aboutTitle")}</h1>
        <p>{t("about1")}</p>
        <p>{t("about2")}</p>
        <p>
          {t("about3")} <a href="https://pickleballsweden.org">pickleballsweden.org</a>.
        </p>
      </header>

      <section className="panel prose">
        <h2>{t("levels")}</h2>
        {leagues.map((league) => (
          <p key={league.id}>
            {t(league.nextEvent ? "levelNow" : "levelOff", { name: league.name, level: league.level })}
          </p>
        ))}
      </section>

      <section className="panel prose" id="ansvariga">
        <h2>{t("organisers")}</h2>
        {head && <OrganizerCard person={head} role={t("head")} />}
        <ul className="league-leads">
          {leagues.map((league) => (
            <li key={league.id}>
              <strong>{league.name}</strong>
              <span>{organizerById(league.lead)?.name ?? t("notAssigned")}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel prose">
        <SignupNote />
        <p>{t("eventLink")}</p>
        <p>{t("namesNote")}</p>
      </section>

      <section className="panel prose">
        <h2>{t("pointsTitle")}</h2>
        <p>{t("pointsIntro")}</p>
        <pre>{t("pointsFormula")}</pre>
        <p>{t("pointsShrink")}</p>
        <p>{t("pointsPools")}</p>
        <p>{t("pointsTie")}</p>
      </section>

      <section className="panel prose">
        <h2>{t("poolATitle")}</h2>
        <p>{t("poolA")}</p>
      </section>

      <section className="panel prose">
        <h2>{t("seedTitle")}</h2>
        <p>{t("seedIntro")}</p>
        <pre>{t("seedFormula")}</pre>
        <p>{t("seedRest")}</p>
        <p>{t("seedAfter")}</p>
      </section>
    </div>
  );
}
