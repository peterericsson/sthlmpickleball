import { createContext, useContext } from "react";

export type AppContextValue = {
  slug: string;
  token: string;
  withKey: (path: string) => string;
  homePath: string;
  leaguesPath: string;
  leaguePath: (leagueId: string) => string;
  eventsPath: string;
  eventPath: (eventId: string) => string;
  playPath: (sessionId: string) => string;
  tvPath: (sessionId?: string) => string;
  aboutPath: string;
  privacyPath: string;
  documentsPath: string;
};

const AppContext = createContext<AppContextValue | null>(null);

export const AppContextProvider = AppContext.Provider;

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error("useApp outside provider");
  }
  return value;
}
