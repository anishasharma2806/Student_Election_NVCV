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
import { Footer } from "../components/Footer";

type Props = { onLogout: () => void };

export function AdminPanel({ onLogout }: Props) {
  const [votes, setVotes] = useState<VoteMap>(() => getVotes());
  const [confirmReset, setConfirmReset] = useState(false);
  const [lastSync, setLastSync] = useState<Date>(new Date());
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    const unsub = subscribe(() => {
      const freshVotes = getVotes();
      setVotes({ ...freshVotes });
      setLastSync(new Date());
    });
    return unsub;
  }, []);

  useEffect(() => {
    let cancelled = false;
    const doVerify = async () => {
      const valid = await verifySession();
      if (cancelled) return;
      if (!valid) onLogout();
      else setVerifying(false);
    };
    doVerify();
    const verifyInterval = setInterval(doVerify, 30000);
    return () => {
      cancelled = true;
      clearInterval(verifyInterval);
    };
  }, [onLogout]);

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
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500">
            Verifying session…
          </p>
        </div>
      </div>
    );
  }

  const max = Math.max(1, ...CANDIDATES.map((c) => votes[c.id] ?? 0));

  const total = totalVotes(votes);

  // Calculate Girl Leader & Totals
  const girls = CANDIDATES.filter((c) => c.gender === "F");
  const totalGirlVotes = girls.reduce((sum, c) => sum + (votes[c.id] ?? 0), 0);
  const maxGirlVotes = Math.max(1, ...girls.map((c) => votes[c.id] ?? 0));
  const girlLeader = [...girls].sort(
    (a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0),
  )[0];
  const girlLeaderVotes = votes[girlLeader.id] ?? 0;
  const isGirlTie =
    girls.filter((c) => (votes[c.id] ?? 0) === girlLeaderVotes).length > 1 &&
    girlLeaderVotes > 0;

  // Calculate Boy Leader & Totals
  const boys = CANDIDATES.filter((c) => c.gender === "M");
  const totalBoyVotes = boys.reduce((sum, c) => sum + (votes[c.id] ?? 0), 0);
  const maxBoyVotes = Math.max(1, ...boys.map((c) => votes[c.id] ?? 0));
  const boyLeader = [...boys].sort(
    (a, b) => (votes[b.id] ?? 0) - (votes[a.id] ?? 0),
  )[0];
  const boyLeaderVotes = votes[boyLeader.id] ?? 0;
  const isBoyTie =
    boys.filter((c) => (votes[c.id] ?? 0) === boyLeaderVotes).length > 1 &&
    boyLeaderVotes > 0;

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
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="relative">
        <SchoolHeader variant="admin" />
        <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          {/* toolbar */}
          <div className="mb-8 mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-emerald-600">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.2em]">
                Live · updated {lastSync.toLocaleTimeString()}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-bold text-gray-700 shadow-sm transition hover:bg-gray-50"
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600 shadow-sm transition hover:bg-red-100 hover:text-red-700"
              >
                <LogOut className="h-4 w-4" /> Logout
              </button>
            </div>
          </div>

          {/* stat cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={<Users className="h-6 w-6" />}
              label="Total Votes Cast"
              value={total}
              bgClass="bg-indigo-50 border-indigo-100 text-indigo-900"
              iconClass="text-indigo-600"
            />
            <StatCard
              icon={<BarChart3 className="h-6 w-6" />}
              label="Candidates"
              value={CANDIDATES.length}
              bgClass="bg-amber-50 border-amber-100 text-amber-900"
              iconClass="text-amber-600"
            />
            <StatCard
              icon={<Crown className="h-6 w-6" />}
              label="Leading Girl"
              value={
                girlLeaderVotes > 0 && !isGirlTie
                  ? girlLeader.name.split(" ")[0]
                  : "—"
              }
              sub={
                girlLeaderVotes > 0
                  ? isGirlTie
                    ? "Tied"
                    : `${girlLeaderVotes} votes`
                  : "No votes yet"
              }
              bgClass="bg-pink-50 border-pink-100 text-pink-900"
              iconClass="text-pink-500"
            />
            <StatCard
              icon={<Crown className="h-6 w-6" />}
              label="Leading Boy"
              value={
                boyLeaderVotes > 0 && !isBoyTie
                  ? boyLeader.name.split(" ")[0]
                  : "—"
              }
              sub={
                boyLeaderVotes > 0
                  ? isBoyTie
                    ? "Tied"
                    : `${boyLeaderVotes} votes`
                  : "No votes yet"
              }
              bgClass="bg-blue-50 border-blue-100 text-blue-900"
              iconClass="text-blue-500"
            />
          </div>

          {/* results list */}
          <div className="mt-8">
            <div className="mb-5 flex items-center justify-between px-2">
              <h3 className="font-serif text-2xl font-bold text-gray-900">
                Vote Tally
              </h3>
              <Trophy className="h-6 w-6 text-amber-500" />
            </div>

            <div className="space-y-4">
              {CANDIDATES.map((c, i) => {
                const count = votes[c.id] ?? 0;

                // 1. Grab the correct totals and maxes based on the candidate's gender
                const categoryTotal =
                  c.gender === "M" ? totalBoyVotes : totalGirlVotes;
                const categoryMax =
                  c.gender === "M" ? maxBoyVotes : maxGirlVotes;

                // 2. Calculate percentages using the gender-specific numbers
                const pct =
                  categoryTotal > 0 ? (count / categoryTotal) * 100 : 0;
                const barPct = (count / categoryMax) * 100;

                // Determine if this candidate is leading their respective category
                const isBoyLeader =
                  c.gender === "M" &&
                  boyLeaderVotes > 0 &&
                  count === boyLeaderVotes &&
                  !isBoyTie;
                const isGirlLeader =
                  c.gender === "F" &&
                  girlLeaderVotes > 0 &&
                  count === girlLeaderVotes &&
                  !isGirlTie;
                const isLeader = isBoyLeader || isGirlLeader;

                return (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="grid grid-cols-[40px_56px_1fr_auto] items-center gap-4 rounded-2xl border border-gray-200 bg-white px-4 py-5 shadow-sm transition hover:shadow-md sm:px-6"
                  >
                    <span className="font-serif text-lg font-bold text-gray-500">
                      {c.serial}
                    </span>

                    <Emblem
                      emblem={c.emblem}
                      className="h-12 w-12 rounded-lg bg-gray-50 p-1 ring-1 ring-gray-200"
                    />

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate font-serif text-xl font-bold text-gray-900">
                          {c.name}
                        </p>
                        {isLeader && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                            <Crown className="h-3 w-3" /> Lead
                          </span>
                        )}
                      </div>

                      <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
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
                      <p className="font-serif text-4xl font-bold tabular-nums text-gray-900">
                        {count}
                      </p>
                      <p className="text-sm font-bold text-gray-500">
                        {pct.toFixed(1)}%
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <p className="mt-8 text-center text-sm font-medium text-gray-400">
            Results are visible only in this control room. The voter panel never
            displays vote counts.
          </p>
        </main>
        <Footer />
      </div>

      {confirmReset && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 px-6 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-2xl"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
              <RotateCcw className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="mt-5 font-serif text-2xl font-bold text-gray-900">
              Reset All Votes?
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              This will permanently clear every vote recorded. This action
              cannot be undone.
            </p>
            <div className="mt-8 flex gap-3">
              <button
                onClick={() => setConfirmReset(false)}
                className="flex-1 rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm font-bold text-gray-700 transition hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleReset}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-red-700"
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

function StatCard({ icon, label, value, sub, bgClass, iconClass }: any) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-6 ${bgClass}`}
    >
      <div className={`flex items-center gap-3 ${iconClass}`}>
        {icon}
        <span className="text-xs font-bold uppercase tracking-[0.2em]">
          {label}
        </span>
      </div>
      {/* Changed text-5xl to text-3xl md:text-4xl and added truncate */}
      <p className="mt-3 truncate font-serif text-3xl font-bold md:text-4xl">
        {value}
      </p>
      {sub && <p className="mt-1 text-sm font-medium opacity-80">{sub}</p>}
    </div>
  );
}
