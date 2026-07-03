import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Vote, Lock } from "lucide-react";
import { CANDIDATES, type Candidate } from "../lib/candidates";
import { castVote } from "../lib/store";
import { playVoteSound, primeAudio } from "../lib/sound";
import { SchoolHeader } from "../components/SchoolHeader";
import { Emblem } from "../components/Emblem";
import { VoteSuccessOverlay } from "../components/VoteSuccessOverlay";
import { Footer } from "../components/Footer";

const LOCK_SECONDS = 7;
// Read password from environment variables, fallback to a default if missing
const BOOTH_PASSWORD = import.meta.env.VITE_BOOTH_PASSWORD || "admin123";

export function VoterPanel() {
  // --- Auth State ---
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [passInput, setPassInput] = useState("");
  const [authError, setAuthError] = useState(false);

  // --- Voting State ---
  const [confirming, setConfirming] = useState<Candidate | null>(null);
  const [success, setSuccess] = useState<Candidate | null>(null);
  const [locked, setLocked] = useState(false);
  const [countdown, setCountdown] = useState(LOCK_SECONDS);

  // 1. Check if device was already unlocked today
  useEffect(() => {
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem("booth_unlocked_date");
    if (savedDate === today) {
      setIsUnlocked(true);
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passInput === BOOTH_PASSWORD) {
      const today = new Date().toDateString();
      localStorage.setItem("booth_unlocked_date", today);
      setIsUnlocked(true);
      setAuthError(false);
    } else {
      setAuthError(true);
      setPassInput("");
    }
  };

  useEffect(() => {
    if (isUnlocked) primeAudio();
  }, [isUnlocked]);

  useEffect(() => {
    if (!locked) return;
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setLocked(false);
          setSuccess(null);
          return LOCK_SECONDS;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [locked]);

  const handleConfirm = () => {
    if (!confirming || locked) return;
    const c = confirming;
    playVoteSound();
    document.body.classList.add("flash-active");
    setTimeout(() => document.body.classList.remove("flash-active"), 1600);
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([200]);
    }
    castVote(c.id);
    setSuccess(c);
    setConfirming(null);
    setLocked(true);
  };

  // Separate candidates by gender
  const girls = useMemo(() => CANDIDATES.filter((c) => c.gender === "F"), []);
  const boys = useMemo(() => CANDIDATES.filter((c) => c.gender === "M"), []);

  // --- RENDERING LOGIN SCREEN ---
  if (!isUnlocked) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4">
        <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-8 shadow-xl">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50">
            <Lock className="h-8 w-8 text-indigo-600" />
          </div>
          <h2 className="text-center font-serif text-3xl font-bold text-gray-900">
            Device Lock
          </h2>
          <p className="mt-2 text-center text-sm font-medium text-gray-500">
            Enter the daily master password to unlock this voting booth.
          </p>

          <form onSubmit={handleUnlock} className="mt-8 space-y-6">
            <div>
              <input
                type="password"
                value={passInput}
                onChange={(e) => {
                  setPassInput(e.target.value);
                  setAuthError(false);
                }}
                placeholder="Enter password..."
                className={`w-full rounded-xl border-2 px-4 py-4 text-center text-xl tracking-widest outline-none transition focus:border-indigo-600 ${
                  authError
                    ? "border-red-400 bg-red-50 text-red-900"
                    : "border-gray-200 bg-gray-50"
                }`}
                autoFocus
              />
              {authError && (
                <p className="mt-2 text-center text-sm font-bold text-red-500">
                  Incorrect password
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-4 text-lg font-bold text-white shadow-md transition hover:bg-indigo-700 active:scale-95"
            >
              Unlock Device
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- RENDERING VOTER PANEL ---
  return (
    <div className="min-h-screen bg-white text-black">
      <div className="relative">
        <SchoolHeader variant="voter" compact />
        <main className="mx-auto max-w-6xl px-3 pb-6 sm:px-6">
          <div className="mt-4 space-y-4 md:mt-5 md:space-y-5 lg:space-y-6">
            {/* Girls Section */}
            {girls.length > 0 && (
              <div className="pt-2">
                <h2 className="border-b-2 border-indigo-100 pb-2 font-serif text-2xl font-bold text-gray-800 md:text-3xl">
                  Girls
                </h2>
                <div className="mt-4 space-y-4 md:mt-5 md:space-y-5 lg:space-y-6">
                  {girls.map((c, i) => (
                    <CandidateRow
                      key={c.id}
                      candidate={c}
                      index={i}
                      locked={locked}
                      onVote={() => setConfirming(c)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Boys Section */}
            {boys.length > 0 && (
              <div className="pt-8">
                <h2 className="border-b-2 border-indigo-100 pb-2 font-serif text-2xl font-bold text-gray-800 md:text-3xl">
                  Boys
                </h2>
                <div className="mt-4 space-y-4 md:mt-5 md:space-y-5 lg:space-y-6">
                  {boys.map((c, i) => (
                    <CandidateRow
                      key={c.id}
                      candidate={c}
                      index={i}
                      locked={locked}
                      onVote={() => setConfirming(c)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>

      {confirming && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm rounded-3xl border border-gray-200 bg-white p-6 sm:p-8 text-center shadow-2xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 font-bold">
              Confirm Your Vote
            </p>

            <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-4 sm:text-left">
              <Emblem
                emblem={confirming.emblem}
                className="h-16 w-16 shrink-0"
              />

              <div className="w-full min-w-0 flex-1">
                <p className="font-serif text-2xl sm:text-3xl font-bold leading-tight text-black break-words">
                  {confirming.name}
                </p>
              </div>
            </div>

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setConfirming(null)}
                className="flex-1 rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg hover:bg-emerald-500"
              >
                Confirm Vote
              </button>
            </div>
          </motion.div>
        </div>
      )}
      <VoteSuccessOverlay candidate={success} countdown={countdown} />
    </div>
  );
}

function CandidateRow({ candidate, index, locked, onVote }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.2) }}
      className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2.5 shadow-sm transition hover:shadow-md md:grid md:grid-cols-[56px_minmax(0,1fr)_72px_64px_auto] md:items-center md:gap-4 md:px-5 lg:gap-6"
    >
      <div className="md:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gray-300 bg-white font-serif text-base font-bold text-gray-800">
            {candidate.serial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="whitespace-nowrap font-serif text-xl font-bold leading-tight text-black">
              {candidate.name}
            </p>
            <p className="text-xs font-bold text-gray-500">
              {candidate.classInfo}
            </p>
          </div>
          <div className="relative shrink-0">
            <img
              src={candidate.photo}
              alt={candidate.name}
              className="h-14 w-14 rounded-xl object-cover ring-2 ring-gray-200 shadow-sm"
            />
          </div>
          <div className="shrink-0 rounded-xl bg-white p-1 ring-1 ring-gray-200 shadow-sm">
            <Emblem emblem={candidate.emblem} className="h-10 w-10" />
          </div>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-3 border-t border-gray-200 pt-2.5">
          <VoteButton locked={locked} onClick={onVote} full />
        </div>
      </div>
      <div className="hidden md:flex md:h-12 md:w-12 md:items-center md:justify-center md:rounded-full md:border-2 md:border-gray-300 md:bg-white md:font-serif md:text-xl md:font-bold md:text-gray-800">
        {candidate.serial}
      </div>
      <div className="hidden md:block">
        <p className="whitespace-nowrap font-serif text-2xl font-bold leading-tight text-black lg:text-3xl">
          {candidate.name}
        </p>
      </div>
      <div className="hidden md:flex md:justify-center">
        <img
          src={candidate.photo}
          alt={candidate.name}
          className="h-16 w-16 rounded-xl object-cover ring-2 ring-gray-200 shadow-sm lg:h-18 lg:w-18"
        />
      </div>
      <div className="hidden md:flex md:justify-center">
        <div className="rounded-xl bg-white p-1.5 ring-1 ring-gray-200 shadow-sm">
          <Emblem emblem={candidate.emblem} className="h-12 w-12" />
        </div>
      </div>
      <div className="hidden md:flex md:justify-end pr-1">
        <VoteButton locked={locked} onClick={onVote} />
      </div>
    </motion.div>
  );
}

function VoteButton({ locked, onClick, full = false }: any) {
  return (
    <button
      onClick={onClick}
      disabled={locked}
      className={`${
        full ? "w-auto px-6" : "px-6 lg:px-8"
      } group relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-indigo-600 to-indigo-800 py-3 text-sm font-bold uppercase tracking-[0.15em] text-white shadow-md transition-all hover:from-indigo-500 hover:to-indigo-700 active:scale-95 disabled:cursor-not-allowed disabled:from-gray-300 disabled:to-gray-400 disabled:opacity-70 lg:text-base`}
    >
      <Vote className="h-4 w-4 lg:h-5 lg:w-5" />
      {locked ? "Locked" : "Vote"}
    </button>
  );
}
