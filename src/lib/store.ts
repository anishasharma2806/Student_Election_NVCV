import { CANDIDATES } from "./candidates";

const STORAGE_KEY = "cvv_election_votes_v1";
const EVENT = "cvv:votes-updated";

export type VoteMap = Record<string, number>;

function read(): VoteMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as VoteMap;
  } catch {
    /* ignore */
  }
  const fresh: VoteMap = {};
  CANDIDATES.forEach((c) => (fresh[c.id] = 0));
  return fresh;
}

function write(map: VoteMap) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  // Notify same-tab listeners instantly
  window.dispatchEvent(new Event(EVENT));
}

export function getVotes(): VoteMap {
  return read();
}

export function castVote(candidateId: string): VoteMap {
  const map = read();
  map[candidateId] = (map[candidateId] ?? 0) + 1;
  write(map);
  return map;
}

export function resetVotes(): VoteMap {
  const fresh: VoteMap = {};
  CANDIDATES.forEach((c) => (fresh[c.id] = 0));
  write(fresh);
  return fresh;
}

export function totalVotes(map: VoteMap): number {
  return Object.values(map).reduce((a, b) => a + (b || 0), 0);
}

/**
 * Subscribe to vote changes using multiple strategies for maximum reliability:
 *  1. Custom event — instant updates within the same tab
 *  2. `storage` event — cross-tab updates (fires in OTHER tabs)
 *  3. Polling every 1.5s — catches any missed events (e.g. same-tab navigation)
 *  4. `focus` / `visibilitychange` — refresh immediately when tab becomes active
 */
export function subscribe(cb: () => void): () => void {
  const onLocal = () => cb();
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) cb();
  };
  const onFocus = () => cb();
  const onVisible = () => {
    if (document.visibilityState === "visible") cb();
  };

  window.addEventListener(EVENT, onLocal);
  window.addEventListener("storage", onStorage);
  window.addEventListener("focus", onFocus);
  document.addEventListener("visibilitychange", onVisible);

  // Poll as a safety net — ensures updates are never missed
  const pollId = setInterval(cb, 1500);

  return () => {
    window.removeEventListener(EVENT, onLocal);
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("focus", onFocus);
    document.removeEventListener("visibilitychange", onVisible);
    clearInterval(pollId);
  };
}
