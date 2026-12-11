import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { detectLang, I18nProvider } from "./i18n";
import { SiteDataProvider } from "./siteData";
import "@fontsource/courier-prime/400.css";
import "@fontsource/courier-prime/700.css";
import "./styles.css";

const basename = import.meta.env.BASE_URL.replace(/\/$/, "");
document.documentElement.lang = detectLang();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <SiteDataProvider>
        <BrowserRouter basename={basename || undefined}>
          <App />
        </BrowserRouter>
      </SiteDataProvider>
    </I18nProvider>
  </StrictMode>,
);
