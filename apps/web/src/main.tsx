import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { isClubSite } from "./clubPath";
import { detectLang, I18nProvider } from "./i18n";
import { ClubPage } from "./pages/Club";
import { SiteDataProvider } from "./siteData";
import "@fontsource/courier-prime/400.css";
import "@fontsource/courier-prime/700.css";
import "./styles.css";

const basename = import.meta.env.BASE_URL.replace(/\/$/, "");
const clubSite = isClubSite(window.location.pathname);
document.documentElement.lang = clubSite ? "sv" : detectLang();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {clubSite ? (
      <ClubPage />
    ) : (
      <I18nProvider>
        <SiteDataProvider>
          <BrowserRouter basename={basename || undefined}>
            <App />
          </BrowserRouter>
        </SiteDataProvider>
      </I18nProvider>
    )}
  </StrictMode>,
);
