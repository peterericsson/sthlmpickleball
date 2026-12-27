import { Link } from "react-router-dom";
import { useApp } from "../app-context";
import { useClubBrand } from "../useClubBrand";
import { useI18n } from "../i18n";
import { PageShell } from "../ui";
import { DOCUMENT_GROUPS } from "./documentsContent";

function formatDate(date: string, lang: "sv" | "en") {
  const value = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(value);
}

export function DocumentsPage() {
  const { lang, t } = useI18n();
  const club = useClubBrand();
  const { withKey, homePath } = useApp();
  const copy = {
    sv: {
      eyebrow: "Dokument",
      title: "Dokument",
      lead: "Här finns föreningens stadgar och protokoll från årsmöten, föreningsstämmor och styrelsemöten.",
      note: "Dokumenten är på svenska.",
      open: "Öppna PDF",
    },
    en: {
      eyebrow: "Documents",
      title: "Documents",
      lead: "Here you will find the association's statutes and minutes from annual general meetings, general meetings and board meetings.",
      note: "The documents are in Swedish only.",
      open: "Open PDF",
    },
  }[lang];

  return (
    <PageShell narrow club={club}>
      <Link to={withKey(homePath)} className="breadcrumb">
        ← {t("backHome")}
      </Link>
      <section className="page-hero">
        <span className="eyebrow">{copy.eyebrow}</span>
        <h1>{copy.title}</h1>
        <p className="muted">{copy.lead}</p>
        <p className="info-note">{copy.note}</p>
      </section>

      <div className="info-stack">
        {DOCUMENT_GROUPS.map((group) => (
          <section className="panel info-panel" key={group.id}>
            <h2>{group.title[lang]}</h2>
            {group.intro ? <p>{group.intro[lang]}</p> : null}
            {group.documents.length === 0 ? (
              <p className="empty-note document-empty">{group.empty?.[lang]}</p>
            ) : (
              <ul className="document-list">
                {group.documents.map((document) => (
                  <li key={document.file} className="document-item">
                    <div className="document-copy">
                      <time dateTime={document.date}>
                        {formatDate(document.date, lang)}
                      </time>
                      <h3>{document.title[lang]}</h3>
                      <p>{document.description[lang]}</p>
                    </div>
                    <a
                      className="btn btn-secondary btn-sm"
                      href={`${import.meta.env.BASE_URL}${document.file}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {copy.open} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </PageShell>
  );
}
