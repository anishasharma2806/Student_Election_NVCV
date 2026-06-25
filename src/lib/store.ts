// Sends the vote to the secure backend
export async function castVote(candidateId: string): Promise<boolean> {
  try {
    const res = await fetch("/api/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ candidateId }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// Fetches live totals for the Admin Panel
export async function getLiveVotes(): Promise<Record<string, number>> {
  try {
    const res = await fetch("/api/results");
    if (!res.ok) return {};
    return await res.json();
  } catch {
    return {};
  }
}
