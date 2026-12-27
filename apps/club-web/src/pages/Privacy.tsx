import { Link } from "react-router-dom";
import { useApp } from "../app-context";
import { useClubBrand } from "../useClubBrand";
import { useI18n } from "../i18n";
import { PageShell } from "../ui";
import { PRIVACY_COPY } from "./privacyContent";

export function PrivacyPage() {
  const { lang, t } = useI18n();
  const club = useClubBrand();
  const { withKey, homePath } = useApp();
  const copy = PRIVACY_COPY[lang];

  return (
    <PageShell narrow club={club}>
      <Link to={withKey(homePath)} className="breadcrumb">
        ← {t("backHome")}
      </Link>
      <section className="page-hero">
        <span className="eyebrow">{copy.eyebrow}</span>
        <h1>{copy.title}</h1>
        <p className="muted">{copy.updated}</p>
      </section>

      <div className="info-stack">
        <section className="panel info-panel">
          {copy.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        {copy.sections.map((section) => (
          <section className="panel info-panel" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.bullets?.length ? (
              <ul>
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <section className="panel info-panel">
          <h2>{copy.contactTitle}</h2>
          <p>{copy.contactBody}</p>
          <p>
            <a className="btn btn-secondary btn-sm" href={`mailto:${copy.contactEmail}`}>
              {copy.contactEmail}
            </a>
          </p>
        </section>
      </div>
    </PageShell>
  );
}
