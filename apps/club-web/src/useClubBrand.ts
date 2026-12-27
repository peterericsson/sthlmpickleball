import { useEffect, useState } from "react";
import { fetchClubHome, type PublicClub } from "./api";
import { useApp } from "./app-context";

const CACHE_KEY = "sthlm-club-brand";
const REFRESH_INTERVAL_MS = 60 * 60 * 1000;

type Listener = () => void;

const listeners = new Set<Listener>();
let inFlight: Promise<void> | null = null;
let lastFetchedAt = 0;

function readCachedClub(): PublicClub | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PublicClub> | null;
    if (!parsed || typeof parsed.name !== "string") return null;
    return parsed as PublicClub;
  } catch {
    return null;
  }
}

let cachedClub: PublicClub | null = readCachedClub();

function sameClub(a: PublicClub | null, b: PublicClub) {
  return Boolean(a) && JSON.stringify(a) === JSON.stringify(b);
}

export function rememberClubBrand(club?: PublicClub | null) {
  if (!club?.name || sameClub(cachedClub, club)) return;
  cachedClub = club;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(club));
  } catch {
    // Storage may be unavailable; the in-memory cache still works.
  }
  for (const listener of listeners) {
    listener();
  }
}

async function refreshClubBrand(slug: string, token: string) {
  const now = Date.now();
  if (
    inFlight ||
    (cachedClub && now - lastFetchedAt < REFRESH_INTERVAL_MS)
  ) {
    return inFlight ?? Promise.resolve();
  }
  lastFetchedAt = now;
  inFlight = fetchClubHome(slug, token, new AbortController().signal)
    .then((data) => {
      if (data?.club) rememberClubBrand(data.club);
    })
    .catch(() => {
      // Keep the cached brand if the API is unavailable.
    })
    .finally(() => {
      inFlight = null;
    });
  return inFlight;
}

export function useClubBrand(): PublicClub | null {
  const { slug, token } = useApp();
  const [club, setClub] = useState<PublicClub | null>(() => cachedClub);

  useEffect(() => {
    const listener = () => setClub(cachedClub);
    listeners.add(listener);
    setClub(cachedClub);
    void refreshClubBrand(slug, token);
    return () => {
      listeners.delete(listener);
    };
  }, [slug, token]);

  return club;
}
