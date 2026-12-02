export type LeaguePlace = {
  name: string;
  lines: string[];
  summary: string;
};

export function leagueOpen(league: LeagueProfile, played: ReadonlySet<string>) {
  return played.has(league.id) || Boolean(league.nextEvent);
}

export type LeaguePrice = {
  id: "guest" | "member";
  amount: string;
};

export type LeagueEvent = {
  date: string;
  pool: string;
  finals: string;
  format: string;
  maxPlayers: string;
  prices: LeaguePrice[];
};

export type LeagueProfile = {
  id: string;
  name: string;
  level: string;
  lead?: string;
  place?: LeaguePlace;
  nextEvent?: LeagueEvent;
};

export const leagues: LeagueProfile[] = [
  {
    id: "black",
    name: "Black 5+",
    level: "Expert",
  },
  {
    id: "red",
    name: "Red 4+",
    level: "High pace",
    lead: "peter-ericsson",
    place: {
      name: "Rydbo 360",
      lines: ["Brovallsvägen 21", "184 94 Åkersberga"],
      summary: "Rydbo 360, Åkersberga",
    },
    nextEvent: {
      date: "2026-12-06",
      pool: "10.00–12.00",
      finals: "12.00–13.00",
      format: "Rotating Round Robin",
      maxPlayers: "16",
      prices: [
        { id: "guest", amount: "90 kr" },
        { id: "member", amount: "10 kr" },
      ],
    },
  },
  {
    id: "blue",
    name: "Blue 3+",
    level: "Medium pace",
  },
  {
    id: "green",
    name: "Green 2+",
    level: "Low pace",
  },
];
