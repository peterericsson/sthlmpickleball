import { rankSundays, type Ranking } from "@sthlm/ranking";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { bundledSundays, type StoredSunday } from "./data";
import { buildEvents, sessionNumber as roundNumber, type ListedEvent } from "./events";
import { useI18n } from "./i18n";

type SiteData = {
  sundays: StoredSunday[];
  ranking: Ranking;
  events: ListedEvent[];
  played: ReadonlySet<string>;
  sessionNumber: (league: string, date: string) => number;
};

const SiteDataContext = createContext<SiteData | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  const [sundays, setSundays] = useState<StoredSunday[] | null>(() => (import.meta.env.DEV ? bundledSundays() : null));
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (import.meta.env.DEV) return;
    let cancelled = false;
    fetch(`${import.meta.env.BASE_URL}data/events.json`)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<StoredSunday[]>;
      })
      .then((data) => {
        if (!cancelled) setSundays([...data].sort((a, b) => a.date.localeCompare(b.date)));
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo<SiteData | null>(() => {
    if (!sundays) return null;
    const played = sundays.filter((sunday) => sunday.matches.length > 0);
    return {
      sundays,
      ranking: rankSundays(played),
      events: buildEvents(played),
      played: new Set(played.map((sunday) => sunday.league)),
      sessionNumber: (league, date) => roundNumber(played, league, date),
    };
  }, [sundays]);

  if (failed) return <p className="status">{t("loadFailed")}</p>;
  if (!value) return <p className="status">{t("loading")}</p>;
  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const value = useContext(SiteDataContext);
  if (!value) throw new Error("useSiteData outside provider");
  return value;
}
