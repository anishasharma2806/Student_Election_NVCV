import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LogOut,
  RotateCcw,
  Crown,
  BarChart3,
  Users,
  Trophy,
  Loader2,
} from "lucide-react";
import { CANDIDATES } from "../lib/candidates";
import {
  getVotes,
  resetVotes,
  subscribe,
  totalVotes,
  type VoteMap,
} from "../lib/store";
import { logout, verifySession, touchSession } from "../lib/auth";
import { SchoolHeader } from "../components/SchoolHeader";
import { Emblem } from "../components/Emblem";

type Props = { onLogout: () => void };

export function AdminPanel({ onLogout }: Props) {
  const [votes, setVotes] = useState<VoteMap>(() => getVotes());
  const [confirmReset, setConfirmReset] = useState(false);
  const [lastSync, setLastSync] = useState<Date>(new Date());
  const [verifying, setVerifying] = useState(true);

  // Vote sync
  useEffect(() => {
    const unsub = subscribe(() => {
      // 1. Fetch the absolute latest clean dictionary from store
      const freshVotes = getVotes();

      // 2. Force update state with a fresh object
      setVotes({ ...freshVotes });

      // 3. Reset the timer
      setLastSync(new Date());
    });
    return unsub;
  }, []);

  // Verify session with server on mount, then periodically
  useEffect(() => {
    let cancelled = false;
    const doVerify = async () => {
      const valid = await verifySession();
      if (cancelled) return;
      if (!valid) {
        onLogout();
      } else {
        setVerifying(false);
      }
    };
    doVerify();
    const verifyInterval = setInterval(doVerify, 30000);
    return () => {
      cancelled = true;
      clearInterval(verifyInterval);
    };
  }, [onLogout]);

  // Session activity tracking (refresh local timestamp)
  useEffect(() => {
    let lastTouch = 0;
    const onActivity = () => {
      const now = Date.now();
      if (now - lastTouch > 5000) {
        lastTouch = now;
        touchSession();
      }
    };
    const events: (keyof WindowEventMap)[] = [
      "mousemove",
      "click",
      "keydown",
      "scroll",
    ];
    events.forEach((ev) => window.addEventListener(ev, onActivity));
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, onActivity));
    };
  }, []);

  if (verifying) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#07152b]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-gold" />
          <p className="text-sm uppercase tracking-[0.2em] text-cream/50">
            Verifying session…
          </p>
        </div>
      </div>
    );
  }

  const total = totalVotes(votes);
  const max = Math.max(1, ...CANDIDATES.map((c) => votes[c.id] ?? 0));
  const leader = [...CANDIDATES].sort(
    (a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0),
  )[0];
  const leaderVotes = votes[leader.id] ?? 0;
  const isTie =
    CANDIDATES.filter((c) => (votes[c.id] ?? 0) === leaderVotes).length > 1 &&
    leaderVotes > 0;

  const handleLogout = () => {
    logout();
    onLogout();
  };

  const handleReset = async () => {
    const freshVotes = await resetVotes();
    setVotes({ ...freshVotes });
    setConfirmReset(false);
  };

  return (
    <div className="min-h-screen bg-[#07152b]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
      </div>
      <div className="relative">
        <SchoolHeader variant="admin" />

        <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          {/* toolbar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-emerald-400">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-300/80">
                Live · updated {lastSync.toLocaleTimeString()}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-cream/80 transition hover:bg-white/5"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-red-400/30 px-4 py-2.5 text-sm font-medium text-red-300 transition hover:bg-red-500/10"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          </div>

          {/* stat cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <StatCard
              icon={<Users className="h-6 w-6" />}
              label="Total Votes Cast"
              value={total}
              accent="from-indigo-500/20 to-indigo-700/10"
            />
            <StatCard
              icon={<BarChart3 className="h-6 w-6" />}
              label="Candidates"
              value={CANDIDATES.length}
              accent="from-gold/20 to-amber-700/10"
            />
            <StatCard
              icon={<Crown className="h-6 w-6" />}
              label="Current Leader"
              value={
                leaderVotes > 0 && !isTie ? leader.name.split(" ")[0] : "—"
              }
              sub={leaderVotes > 0 ? `${leaderVotes} votes` : "No votes yet"}
              accent="from-emerald-500/20 to-emerald-700/10"
            />
          </div>

          {/* results table */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-gold/15 bg-white/[0.03]">
            <div className="flex items-center justify-between border-b border-gold/15 bg-white/[0.04] px-6 py-4">
              <h3 className="font-serif text-xl font-bold text-cream">
                Vote Tally
              </h3>
              <Trophy className="h-5 w-5 text-gold" />
            </div>
            <div className="divide-y divide-white/5">
              {CANDIDATES.map((c, i) => {
                const count = votes[c.id] ?? 0;
                const pct = total > 0 ? (count / total) * 100 : 0;
                const barPct = (count / max) * 100;
                const isLeader =
                  leaderVotes > 0 && count === leaderVotes && !isTie;
                return (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="grid grid-cols-[40px_56px_1fr_auto] items-center gap-4 px-4 py-4 sm:px-6"
                  >
                    <span className="font-serif text-lg font-bold text-gold/70">
                      {c.serial}
                    </span>
                    <Emblem emblem={c.emblem} className="h-11 w-11" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-semibold text-cream">
                          {c.name}
                        </p>
                        {isLeader && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-300">
                            <Crown className="h-3 w-3" /> Lead
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-cream/40">{c.position}</p>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${c.accent}, ${c.accent}99)`,
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: `${barPct}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-serif text-3xl font-bold tabular-nums text-cream">
                        {count}
                      </p>
                      <p className="text-xs text-cream/40">{pct.toFixed(1)}%</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-cream/30">
            Results are visible only in this control room. The voter panel never
            displays vote counts.
          </p>
        </main>
      </div>

      {/* reset confirm */}
      {confirmReset && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm rounded-3xl border border-red-400/30 bg-ink p-8 text-center shadow-2xl"
          >
            <RotateCcw className="mx-auto h-10 w-10 text-red-400" />
            <h3 className="mt-4 font-serif text-2xl font-bold text-cream">
              Reset All Votes?
            </h3>
            <p className="mt-2 text-sm text-cream/60">
              This will permanently clear every vote recorded. This action
              cannot be undone.
            </p>
            <div className="mt-6 flex gap-3">
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 rounded-xl border border-white/15 px-4 py-3 text-sm font-medium text-cream/80 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="flex-1 rounded-xl bg-gradient-to-b from-red-500 to-red-700 px-4 py-3 text-sm font-bold text-white transition hover:from-red-400 hover:to-red-600"
              >
                Reset Everything
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  sub?: string;
  accent: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${accent} p-6`}
    >
      <div className="flex items-center gap-3 text-cream/70">
        {icon}
        <span className="text-xs font-medium uppercase tracking-[0.2em]">
          {label}
        </span>
      </div>
      <p className="mt-3 font-serif text-4xl font-bold text-cream">{value}</p>
      {sub && <p className="mt-1 text-sm text-cream/50">{sub}</p>}
    </div>
  );
}
