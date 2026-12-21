export type PublicClub = {
  slug: string;
  name: string;
  about?: string;
  slogan?: string;
  logoUrl?: string;
  coverUrl?: string;
  color?: string;
  color2?: string;
  gradient?: boolean;
};

export type PublicPlayStatus = "setup" | "live" | "finished";

export type PublicPlaySummary = {
  sessionId: string;
  name: string;
  formatId: string;
  formatLabel: string;
  playType: "doubles" | "singles";
  status: PublicPlayStatus;
  entrantCount: number;
  teamSize: number;
  updatedAt?: string;
  startsAt?: string;
  endsAt?: string;
  rounds?: number;
  completedRounds?: number;
  leagueId?: string;
  seasonId?: string;
  leagueDayId?: string;
};

export type PublicEventSummary = {
  id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  startsAt: string;
  endsAt: string;
  place: string;
  courts?: number;
  maxPlayers?: number;
  cancelled?: boolean;
  eventType?: "social" | "club_night" | "league" | "tournament";
  playType?: "doubles" | "singles";
  entryMode?: "players" | "teams";
  leagueId?: string;
  seasonId?: string;
  leagueDayId?: string;
  entriesCount?: number;
  play?: PublicPlaySummary;
};

export type PublicEventEntry = {
  id: string;
  players: string[];
  userIds?: string[];
  createdAt: string;
  createdBy: string;
};

export type PublicStandingRow = {
  rank: number;
  name: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  pointsFor: number;
  pointsAgainst: number;
  pointsWon: number;
  pointsLost: number;
  pool?: number;
};

export type PublicPlaceholder = {
  kind: "winner" | "loser";
  matchId: string;
  stage?: string;
  label: string;
  isBronze?: boolean;
};

export type PublicMatch = {
  matchId: string;
  round: number;
  court: number;
  courtName?: string;
  pool?: number;
  status: "pending" | "open" | "complete";
  stage?: string;
  label?: string;
  isBronze?: boolean;
  seedA?: number;
  seedB?: number;
  sideA: string[];
  sideB: string[];
  scoreA?: number;
  scoreB?: number;
  games?: { scoreA: number; scoreB: number }[];
  winnerSide?: "A" | "B";
  placeholderA?: PublicPlaceholder;
  placeholderB?: PublicPlaceholder;
};

export type PublicRound = {
  round: number;
  complete: boolean;
  matches: PublicMatch[];
};

export type PublicPool = {
  id: number;
  name: string;
  standings: PublicStandingRow[];
  rounds: PublicRound[];
};

export type PublicTeam = {
  id: string;
  name: string;
  players: string[];
};

export type PublicPlayoffStage = {
  key: string;
  round: number;
  titleKey: "quarterfinal" | "semifinal" | "final";
  allComplete: boolean;
  matches: PublicMatch[];
};

export type PublicMedalists = {
  gold?: string;
  silver?: string;
  bronze?: string;
};

export type PublicPlayoff = {
  sessionId: string;
  type?: "final" | "sf_final" | "qf_sf_final";
  status: PublicPlayStatus;
  finished: boolean;
  stages: PublicPlayoffStage[];
  allComplete: boolean;
  medalists: PublicMedalists;
  updatedAt?: string;
};

export type PublicPlay = PublicPlaySummary & {
  sport?: string;
  finished: boolean;
  stopped: boolean;
  teams: PublicTeam[];
  pools: PublicPool[];
  playoff: PublicPlayoff | null;
};

export type PublicEventDetail = PublicEventSummary & {
  play?: PublicPlay;
  entries: PublicEventEntry[];
};

export type PublicHome = {
  club: PublicClub;
  events: PublicEventSummary[];
};

export type PublicLeagueSummary = {
  id: string;
  name: string;
  seasonId: string;
  playType: "doubles" | "singles";
  formatId: string;
  formatLabel: string;
  colorKey: string;
  active: boolean;
  playCount: number;
  dayCount: number;
  latestPlayAt?: string;
};

export type PublicLeagueDay = {
  id: string;
  startsAt?: string;
  plays: PublicPlaySummary[];
};

export type LeagueRankingHistoryPoint = {
  dayId: string;
  startsAt?: string;
  rank: number;
  points: number;
  played: number;
  wins: number;
  losses: number;
  days: number;
  playerCount: number;
};

export type LeagueRankingRow = {
  rank: number;
  name: string;
  days: number;
  played: number;
  wins: number;
  weightedWins: number;
  draws: number;
  losses: number;
  pointsWon: number;
  pointsLost: number;
  winPct: number;
  pointsWonPct: number;
  showedUpPct: number;
  points: number;
  history: LeagueRankingHistoryPoint[];
};

export type LeagueRanking = {
  leagueId: string;
  seasonId: string;
  formula: string;
  dayCount: number;
  playCount: number;
  updatedAt: string;
  rows: LeagueRankingRow[];
};

export type PublicLeagueDetail = PublicLeagueSummary & {
  days: PublicLeagueDay[];
  ranking: LeagueRanking;
};

export type PublicLeagues = {
  club: PublicClub;
  leagues: PublicLeagueSummary[];
};

const API_BASE = (
  import.meta.env.VITE_CASPER_API_URL ??
  (import.meta.env.DEV ? "http://localhost:4000" : "https://api.casperplay.app")
).replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
  ) {
    super(code);
    this.name = "ApiError";
  }
}

export async function publicGet<T>(
  path: string,
  token: string,
  signal?: AbortSignal,
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      "x-casper-publish-token": token,
    },
    cache: "no-store",
    signal,
  });
  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }
  if (!res.ok) {
    const code =
      body && typeof body === "object" && "error" in body
        ? String((body as { error: unknown }).error)
        : `http_${res.status}`;
    throw new ApiError(res.status, code);
  }
  return body as T;
}

export function fetchClubHome(slug: string, token: string, signal?: AbortSignal) {
  return publicGet<PublicHome>(
    `/public/club-pages/${encodeURIComponent(slug)}`,
    token,
    signal,
  );
}

export function fetchClubEvent(
  slug: string,
  eventId: string,
  token: string,
  signal?: AbortSignal,
) {
  return publicGet<{ club: PublicClub; event: PublicEventDetail }>(
    `/public/club-pages/${encodeURIComponent(slug)}/events/${encodeURIComponent(eventId)}`,
    token,
    signal,
  );
}

export function fetchClubPlay(
  slug: string,
  sessionId: string,
  token: string,
  signal?: AbortSignal,
) {
  return publicGet<{ club: PublicClub; play: PublicPlay }>(
    `/public/club-pages/${encodeURIComponent(slug)}/plays/${encodeURIComponent(sessionId)}`,
    token,
    signal,
  );
}

export function fetchClubLeagues(
  slug: string,
  token: string,
  signal?: AbortSignal,
) {
  return publicGet<PublicLeagues>(
    `/public/club-pages/${encodeURIComponent(slug)}/leagues`,
    token,
    signal,
  );
}

export function fetchClubLeague(
  slug: string,
  leagueId: string,
  token: string,
  signal?: AbortSignal,
) {
  return publicGet<{ club: PublicClub; league: PublicLeagueDetail }>(
    `/public/club-pages/${encodeURIComponent(slug)}/leagues/${encodeURIComponent(leagueId)}`,
    token,
    signal,
  );
}
