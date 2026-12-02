import { initialSeedState } from "@/data/seed";
import type { ClaimFlowState } from "@/types";

const STORAGE_KEY = "claimflow_state_v1";

export function loadPersistedState(): ClaimFlowState {
  if (typeof window === "undefined") {
    return initialSeedState;
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSeedState));
      return initialSeedState;
    }
    const parsed = JSON.parse(raw) as ClaimFlowState;
    if (
      !parsed ||
      !Array.isArray(parsed.projects) ||
      !Array.isArray(parsed.claims) ||
      !Array.isArray(parsed.payments)
    ) {
      return initialSeedState;
    }
    return parsed;
  } catch {
    return initialSeedState;
  }
}

export function savePersistedState(state: ClaimFlowState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in prototype mode
  }
}

export function resetPersistedState(): ClaimFlowState {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initialSeedState));
    } catch {
      // Ignore storage errors
    }
  }
  return structuredClone(initialSeedState);
}
