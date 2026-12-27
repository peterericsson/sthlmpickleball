import { Link } from "react-router-dom";
import { useApp } from "../app-context";
import { useClubBrand } from "../useClubBrand";
import { useI18n } from "../i18n";
import { PageShell } from "../ui";
import { ABOUT_COPY, BOARD_MEMBERS } from "./aboutContent";

export function AboutPage() {
  const { lang, t } = useI18n();
  const club = useClubBrand();
  const { withKey, homePath, privacyPath, documentsPath } = useApp();
  const copy = ABOUT_COPY[lang];
  const statutesUrl = `${import.meta.env.BASE_URL}dokument/stadgar-sthlm-pickleball-club.pdf`;

  return (
    <PageShell narrow club={club}>
      <Link to={withKey(homePath)} className="breadcrumb">
        ← {t("backHome")}
      </Link>
      <section className="page-hero">
        <span className="eyebrow">{copy.eyebrow}</span>
        <h1>{copy.title}</h1>
        <p className="muted">{copy.lead}</p>
      </section>

      <div className="info-grid">
        <section className="panel info-panel">
          <h2>{copy.aboutTitle}</h2>
          {copy.aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
        <aside className="panel info-panel">
          <h2>{copy.factsTitle}</h2>
          <dl className="info-facts">
            {copy.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  {fact.href ? <a href={fact.href}>{fact.value}</a> : fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section className="info-section">
        <h2>{copy.boardTitle}</h2>
        <p className="muted">{copy.boardIntro}</p>
        <div className="board-grid">
          {BOARD_MEMBERS.map((member) => (
            <article className="board-card" key={member.name}>
              <span className="board-role">{member.role[lang]}</span>
              <h3 className="board-name">{member.name}</h3>
              {member.email ? (
                <a className="board-email" href={`mailto:${member.email}`}>
                  {member.email}
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <div className="info-grid info-grid-even">
        <section className="panel info-panel">
          <h2>{copy.statutesTitle}</h2>
          <p>{copy.statutesBody}</p>
          <p>
            <a
              className="btn btn-secondary btn-sm"
              href={statutesUrl}
              target="_blank"
              rel="noreferrer"
            >
              {copy.statutesLink}
            </a>
          </p>
          <p className="info-note">{copy.statutesNote}</p>
          <p>
            <Link to={withKey(documentsPath)} className="text-link">
              {t("documents")} →
            </Link>
          </p>
        </section>
        <section className="panel info-panel">
          <h2>{copy.membershipTitle}</h2>
          {copy.membershipParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>
      </div>

      <div className="info-grid info-grid-even">
        <section className="panel info-panel">
          <h2>{copy.contactTitle}</h2>
          <p>{copy.contactBody}</p>
          <p>
            <a className="btn btn-primary btn-sm" href={`mailto:${copy.contactEmail}`}>
              {copy.contactEmail}
            </a>
          </p>
        </section>
        <section className="panel info-panel">
          <h2>{copy.privacyTitle}</h2>
          <p>{copy.privacyBody}</p>
          <p>
            <Link
              className="btn btn-secondary btn-sm"
              to={withKey(privacyPath)}
            >
              {copy.privacyLink} →
            </Link>
          </p>
        </section>
      </div>
    </PageShell>
  );
}
