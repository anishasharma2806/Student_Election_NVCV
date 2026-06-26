import { CANDIDATES } from "./candidates";

export type VoteMap = Record<string, number>;

// 1. Export totalVotes
export function totalVotes(map: VoteMap): number {
  return Object.values(map).reduce((a, b) => a + (b || 0), 0);
}

// In-memory sync state fallback
let localCache: VoteMap = {};
CANDIDATES.forEach((c) => (localCache[c.id] = 0));

// 2. Export getVotes
export function getVotes(): VoteMap {
  return localCache;
}

// 3. Export castVote
export async function castVote(candidateId: string): Promise<boolean> {
  try {
    const res = await fetch("/api/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ candidateId }),
    });
    if (res.ok) {
      localCache[candidateId] = (localCache[candidateId] ?? 0) + 1;
    }
    return res.ok;
  } catch {
    return false;
  }
}

// 4. Export getLiveVotes
export async function getLiveVotes(): Promise<VoteMap> {
  try {
    const res = await fetch("/api/results");
    if (!res.ok) return localCache;

    const data = await res.json();

    // Transform array: [{id: 'c1', count: 0}, ...] -> {c1: 0, ...}
    const newCache: VoteMap = {};
    if (Array.isArray(data)) {
      data.forEach((row: any) => {
        newCache[row.id] = Number(row.count) || 0;
      });
    }

    localCache = newCache;
    return newCache;
  } catch {
    return localCache;
  }
}

// 5. Export resetVotes
export async function resetVotes(): Promise<VoteMap> {
  const fresh: VoteMap = {};
  CANDIDATES.forEach((c) => (fresh[c.id] = 0));
  localCache = fresh;
  return fresh;
}

// 6. Export subscribe
export function subscribe(cb: () => void): () => void {
  const fetchInterval = setInterval(async () => {
    await getLiveVotes();
    cb();
  }, 2000);

  getLiveVotes().then(() => cb());

  return () => {
    clearInterval(fetchInterval);
  };
}
