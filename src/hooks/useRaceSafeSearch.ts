import { useState, useEffect, useRef } from "react";
import { GymClass, NetworkLog } from "../types";

/**
 * ============================================================================
 * PROJECT 22 VIVA OBJECTIVE: THE SEARCH RACE CONDITION & CLEANUP
 * ============================================================================
 * 
 * WHY THIS RACE OCCURS:
 * When a user types rapidly (e.g., "S" -> "St" -> "Str" -> "Strength"), an asynchronous
 * network request or search task is triggered on every keystroke.
 * In the real world, network latency is non-deterministic:
 * - Request 1 ("S") might take 1100ms because of a cold cache or congested route.
 * - Request 4 ("Strength") might finish in just 200ms.
 * 
 * Without cleanup, Request 4 finishes first and renders "Strength" results.
 * Then 900ms later, Request 1 finally resolves and OVERWRITES the UI with results for "S"!
 * The search box displays "Strength", but the user sees results for "S". This is a
 * classic asynchronous race condition.
 * 
 * HOW THIS HOOK FIXES IT:
 * 1. AbortController: When the user types a new letter, the component re-renders.
 *    The `useEffect` cleanup function runs BEFORE the next effect, calling `controller.abort()`.
 * 2. Signal Check: If `controller.signal.aborted` is true (or `requestId !== latestId`),
 *    the stale response is safely discarded.
 * 3. Timer Clearance: In simulated latency, `clearTimeout(timer)` cancels in-flight work.
 * ============================================================================
 */
export function useRaceSafeSearch(
  query: string,
  allClasses: GymClass[],
  safeMode: boolean = true
) {
  const [results, setResults] = useState<GymClass[]>(allClasses);
  const [loading, setLoading] = useState<boolean>(false);
  const [networkLogs, setNetworkLogs] = useState<NetworkLog[]>([]);

  // Ref tracking incremental request IDs to identify the latest in-flight query
  const requestIdRef = useRef<number>(0);

  useEffect(() => {
    // Increment request ID for each new keystroke / query
    const thisRequestId = ++requestIdRef.current;
    const controller = new AbortController();
    const startTime = Date.now();

    setLoading(true);

    // Realistic artificial latency:
    // Notice: To reliably demonstrate the race condition in buggy mode,
    // we make short queries (e.g. 1-2 letters) SLOWER (900-1400ms)
    // and longer specific queries FASTER (150-350ms).
    // This guarantees that "Str" finishes BEFORE "S", triggering the race!
    const simulatedDelay = query.length <= 2 
      ? 1100 + Math.floor(Math.random() * 300) 
      : 200 + Math.floor(Math.random() * 150);

    const logEntry: NetworkLog = {
      id: thisRequestId,
      query: query || "(all)",
      delay: simulatedDelay,
      status: "pending",
      timestamp: new Date().toLocaleTimeString(),
      responsePreview: "In flight..."
    };

    setNetworkLogs((prev) => [logEntry, ...prev.slice(0, 7)]);

    const timerId = window.setTimeout(() => {
      // If safeMode is enabled, check if this request was aborted or superseded:
      if (safeMode && (controller.signal.aborted || thisRequestId !== requestIdRef.current)) {
        setNetworkLogs((prev) =>
          prev.map((log) =>
            log.id === thisRequestId
              ? { ...log, status: "aborted", responsePreview: "Cancelled via cleanup" }
              : log
          )
        );
        return;
      }

      // If safeMode is FALSE, we deliberately omit the abort check to demonstrate the bug!
      const q = query.trim().toLowerCase();
      const matched = q
        ? allClasses.filter((c) =>
            `${c.title} ${c.coach} ${c.category} ${c.level}`.toLowerCase().includes(q)
          )
        : allClasses;

      // In buggy mode: if a stale request finishes late, it overrides newer state!
      const isStale = thisRequestId !== requestIdRef.current;

      setResults(matched);
      setLoading(false);

      setNetworkLogs((prev) =>
        prev.map((log) =>
          log.id === thisRequestId
            ? {
                ...log,
                status: isStale ? "stale-overwritten" : "resolved",
                responsePreview: `${matched.length} classes found${isStale ? " (STALE BUG!)" : ""}`
              }
            : log
        )
      );
    }, simulatedDelay);

    // ========================================================================
    // EFFECT CLEANUP FUNCTION:
    // Runs before the effect re-executes with a new query, or when unmounting.
    // ========================================================================
    return () => {
      if (safeMode) {
        // Abort the fetch / controller signal
        controller.abort();
        // Clear the timeout so stale callbacks never fire
        window.clearTimeout(timerId);
      }
      // If safeMode is false, we intentionally leave the timer running to demonstrate the bug!
    };
  }, [query, allClasses, safeMode]);

  return { results, loading, networkLogs };
}
