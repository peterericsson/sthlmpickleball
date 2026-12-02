export type SundayMatch = {
  round: number;
  sourceId: string;
  team1: string[];
  team2: string[];
  score1: number;
  score2: number;
  pool?: string;
};

export type SundayPlayer = {
  sourceId?: string;
  sourceName?: string;
  name: string;
  pool?: string;
};

export type Sunday = {
  id: string;
  date: string;
  name: string;
  league: string;
  pool?: string;
  players: SundayPlayer[];
  matches: SundayMatch[];
};

export type RankedPlayer = {
  rank: number;
  name: string;
  sundays: number;
  showedUp: number;
  played: number;
  wins: number;
  losses: number;
  winPct: number;
  pointsWonPct: number;
  points: number;
};

export type Medalist = {
  place: number;
  name: string;
  date: string;
};

export type PoolRow = {
  name: string;
  wins: number;
  losses: number;
  pf: number;
  pa: number;
};

export type PoolBoard = {
  date: string;
  name: string;
  pool: string;
  label: string;
  rows: PoolRow[];
};

export type ListedMatch = {
  round: number;
  team1: string[];
  team2: string[];
  score1: number;
  score2: number;
};

export type EventPool = PoolBoard & {
  matches: ListedMatch[];
};

export type Ranking = {
  players: RankedPlayer[];
  medalists: Medalist[];
  sundayCount: number;
  playerMatchCount: number;
  matchCap: number;
};
