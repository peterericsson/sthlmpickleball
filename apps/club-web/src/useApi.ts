import { useEffect, useState } from "react";
import { ApiError } from "./api";

export type ApiState<T> = {
  data: T | null;
  error: ApiError | Error | null;
  loading: boolean;
  lastUpdated: Date | null;
  refresh: () => void;
};

export function useApi<T>(
  load: ((signal: AbortSignal) => Promise<T>) | null,
  intervalMs = 0,
): ApiState<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<ApiError | Error | null>(null);
  const [loading, setLoading] = useState(Boolean(load));
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (!load) {
      setData(null);
      setError(null);
      setLoading(false);
      return;
    }
    const loader = load;
    let cancelled = false;
    let intervalId: ReturnType<typeof setInterval> | undefined;
    let controller: AbortController | null = null;

    async function run(initial: boolean) {
      if (initial) {
        setLoading(true);
      }
      controller?.abort();
      controller = new AbortController();
      try {
        const result = await loader(controller.signal);
        if (!cancelled) {
          setData(result);
          setError(null);
          setLastUpdated(new Date());
        }
      } catch (err) {
        if (cancelled || (err instanceof DOMException && err.name === "AbortError")) {
          return;
        }
        setError(err instanceof Error ? err : new Error("request failed"));
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void run(true);
    if (intervalMs > 56) {
      intervalId = setInterval(() => {
        if (!cancelled) {
          void run(false);
        }
      }, intervalMs);
    }
    return () => {
      cancelled = true;
      controller?.abort();
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [load, intervalMs, nonce]);

  return {
    data,
    error,
    loading,
    lastUpdated,
    refresh: () => setNonce((value) => value + 1),
  };
}
