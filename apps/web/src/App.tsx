import { useEffect, useState } from "react";
import { NavLink, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import { useI18n, type Lang } from "./i18n";
import { AboutPage } from "./pages/About";
import { HomePage } from "./pages/Home";
import { LeaguePage } from "./pages/League";
import { RankingPage } from "./pages/Ranking";
import { ResultEventPage, ResultsPage } from "./pages/Results";
import { DrawPage } from "./pages/Draw";
import { HistoryPage } from "./pages/History";
import { SeedPage } from "./pages/Seed";
import { publicUrl } from "./publicUrl";
import { paths } from "./routes";

function RedirectKeepingHash({ to }: { to: string }) {
  const { hash } = useLocation();
  const next = hash === "#anmalan" ? "#signup" : hash;
  return <Navigate to={`${to}${next}`} replace />;
}

function LangSwitch() {
  const { lang, setLang, t } = useI18n();
  const options: Lang[] = ["sv", "en"];

  return (
    <div className="lang-switch" role="group" aria-label={t("language")}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={lang === option}
          onClick={() => setLang(option)}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function App() {
  const { t } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const links = [
    [paths.home, t("navHome")],
    [paths.ranking, t("navRanking")],
    [paths.results, t("navResults")],
    [paths.about, t("navAbout")],
  ] as const;

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <header className="site-header">
        <div className="header-bar">
          <NavLink to={paths.home} className="brand" aria-label={t("homeBrand")}>
            <img src={publicUrl("sthlm-pickleball-logo.svg")} alt="" />
          </NavLink>
          <LangSwitch />
          <button
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? t("closeMenu") : t("openMenu")}</span>
            <span className="burger" aria-hidden="true" />
          </button>
        </div>
        <nav id="site-nav" className={menuOpen ? "is-open" : undefined}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/leagues/:id" element={<LeaguePage />} />
          <Route path="/ranking" element={<RankingPage />} />
          <Route path="/historik" element={<HistoryPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/results/:id" element={<ResultEventPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/events/seed/:stamp" element={<SeedPage />} />
          <Route path="/events/:id" element={<DrawPage />} />
          <Route path="/ligor" element={<Navigate to={paths.home} replace />} />
          <Route path="/ligor/:id" element={<LegacyLeagueRedirect />} />
          <Route path="/resultat" element={<Navigate to={paths.results} replace />} />
          <Route path="/resultat/:id" element={<LegacyResultRedirect />} />
          <Route path="/om" element={<RedirectKeepingHash to={paths.about} />} />
          <Route path="/spelare" element={<Navigate to={paths.ranking} replace />} />
          <Route path="/poang" element={<Navigate to={paths.about} replace />} />
        </Routes>
      </main>
    </>
  );
}

function LegacyLeagueRedirect() {
  const { id } = useParams();
  return <Navigate to={paths.league(id || "")} replace />;
}

function LegacyResultRedirect() {
  const { id } = useParams();
  return <Navigate to={paths.result(id || "")} replace />;
}
