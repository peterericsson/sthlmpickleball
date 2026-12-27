import { useCallback } from "react";
import { fetchClubHome, type PublicClub } from "./api";
import { useApp } from "./app-context";
import { useApi } from "./useApi";

export function useClubBrand(): PublicClub | null {
  const { slug, token } = useApp();
  const load = useCallback(
    (signal: AbortSignal) => fetchClubHome(slug, token, signal),
    [slug, token],
  );
  const { data } = useApi(load);
  return data?.club ?? null;
}
