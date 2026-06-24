import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Vote } from "lucide-react";
import { CANDIDATES, type Candidate } from "../lib/candidates";
import { castVote } from "../lib/store";
import { playVoteSound, primeAudio } from "../lib/sound";
import { SchoolHeader } from "../components/SchoolHeader";
import { Emblem } from "../components/Emblem";
import { VoteSuccessOverlay } from "../components/VoteSuccessOverlay";

const LOCK_SECONDS = 10;

export function VoterPanel() {
  const [confirming, setConfirming] = useState<Candidate | null>(null);
  const [success, setSuccess] = useState<Candidate | null>(null);
  const [locked, setLocked] = useState(false);
  const [countdown, setCountdown] = useState(LOCK_SECONDS);

  useEffect(() => {
    primeAudio();
  }, []);

  // countdown timer while locked
  useEffect(() => {
    if (!locked) return;
    setCountdown(LOCK_SECONDS);
    const start = Date.now();
    const id = setInterval(() => {
      const remaining = Math.max(0, LOCK_SECONDS - Math.round((Date.now() - start) / 1000));
      setCountdown(remaining);
      if (remaining <= 0) {
        clearInterval(id);
        setLocked(false);
        setSuccess(null);
      }
    }, 250);
    return () => clearInterval(id);
  }, [locked]);

  const handleConfirm = () => {
    if (!confirming || locked) return;
    const c = confirming;
    setConfirming(null);
    castVote(c.id);
    // feedback: vibration + sound + green light + lock
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([120, 60, 120, 60, 200]);
    }
    playVoteSound();
    setSuccess(c);
    setLocked(true);
  };

  const rows = useMemo(() => CANDIDATES, []);

  return (
    <div className="min-h-screen bg-[#07152b]">
      {/* ambient background flourishes */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-indigo-500/5 blur-3xl" />
      </div>

      <div className="relative">
        {/* Compact header — fits 8 candidates on one screen */}
        <SchoolHeader variant="voter" compact />

        <main className="mx-auto max-w-6xl px-3 pb-4 sm:px-6">
          {/* 5-column header — visible on tablet & up */}
          <div className="hidden rounded-xl border border-gold/15 bg-white/[0.04] px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-gold/70 md:grid md:grid-cols-[44px_56px_minmax(0,1.4fr)_56px_minmax(0,1fr)] md:items-center md:gap-3 lg:gap-5">
            <div>Sr.</div>
            <div className="text-center">Photo</div>
            <div>Name</div>
            <div className="text-center">Symbol</div>
            <div className="text-center">Action</div>
          </div>

          {/* Single column — one candidate below the other, all screen sizes */}
          <div className="mt-2 space-y-2 md:mt-2.5 md:space-y-2.5">
            {rows.map((c, i) => (
              <CandidateRow
                key={c.id}
                candidate={c}
                index={i}
                locked={locked}
                onVote={() => setConfirming(c)}
              />
            ))}
          </div>
        </main>
      </div>

      {/* Confirm modal */}
      {confirming && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-sm rounded-3xl border border-gold/30 bg-ink p-8 text-center shadow-2xl"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold/70">Confirm Your Vote</p>
            <div className="mt-5 flex items-center justify-center gap-4">
              <Emblem emblem={confirming.emblem} className="h-14 w-14" />
              <div className="text-left">
                <p className="whitespace-nowrap font-serif text-2xl font-bold text-cream">
                  {confirming.name}
                </p>
                <p className="text-xs text-gold/80 uppercase tracking-wide">{confirming.position}</p>
              </div>
            </div>
            <p className="mt-5 text-sm text-cream/60">
              Once confirmed, your vote cannot be changed. Please verify carefully.
            </p>
            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setConfirming(null)}
                className="flex-1 rounded-xl border border-white/15 px-4 py-3 text-sm font-medium text-cream/80 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirm}
                className="flex-1 rounded-xl bg-gradient-to-b from-emerald-400 to-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/40 transition hover:from-emerald-300 hover:to-emerald-500"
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

function CandidateRow({
  candidate,
  index,
  locked,
  onVote,
}: {
  candidate: Candidate;
  index: number;
  locked: boolean;
  onVote: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.2) }}
      className="rounded-xl border border-gold/15 bg-white/[0.03] px-3 py-2 transition hover:border-gold/30 hover:bg-white/[0.05] sm:px-4 md:grid md:grid-cols-[44px_56px_minmax(0,1.4fr)_56px_minmax(0,1fr)] md:items-center md:gap-3 md:px-4 md:py-2 lg:gap-5"
    >
      {/* ---- Mobile layout: compact stacked ---- */}
      <div className="md:hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-ink-soft font-serif text-base font-bold text-gold">
            {candidate.serial}
          </div>
          <div className="relative shrink-0">
            <img
              src={candidate.photo}
              alt={candidate.name}
              className="h-12 w-12 rounded-xl object-cover ring-2 ring-gold/25"
            />
            <span
              className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-[#07152b]"
              style={{ background: candidate.accent }}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="whitespace-nowrap font-serif text-base font-semibold leading-tight text-cream">
              {candidate.name}
            </p>
            <p className="text-[10px] text-cream/50">{candidate.classInfo}</p>
          </div>
          <div className="shrink-0 rounded-lg bg-white/[0.04] p-1 ring-1 ring-white/10">
            <Emblem emblem={candidate.emblem} className="h-8 w-8" />
          </div>
        </div>
        <div className="mt-1.5 flex items-center justify-between gap-3">
          <p className="inline-block rounded-full bg-gold/10 px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-gold/90">
            {candidate.position}
          </p>
          <VoteButton locked={locked} onClick={onVote} full />
        </div>
      </div>

      {/* ---- Tablet / Desktop: 5 columns, compact ---- */}
      <div className="hidden md:flex md:h-9 md:w-9 md:items-center md:justify-center md:rounded-full md:border md:border-gold/30 md:bg-ink-soft md:font-serif md:text-base md:font-bold md:text-gold">
        {candidate.serial}
      </div>

      <div className="hidden md:flex md:justify-center">
        <div className="relative">
          <img
            src={candidate.photo}
            alt={candidate.name}
            className="h-12 w-12 rounded-xl object-cover ring-2 ring-gold/25 lg:h-14 lg:w-14"
          />
          <span
            className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full ring-2 ring-[#07152b]"
            style={{ background: candidate.accent }}
          />
        </div>
      </div>

      <div className="hidden md:block">
        <p className="whitespace-nowrap font-serif text-lg font-semibold leading-tight text-cream lg:text-xl">
          {candidate.name}
        </p>
        <div className="mt-0.5 flex items-center gap-2">
          <span className="text-[11px] text-cream/50">{candidate.classInfo}</span>
          <span className="inline-block rounded-full bg-gold/10 px-2 py-0.5 text-[10px] font-medium tracking-wide text-gold/90">
            {candidate.position}
          </span>
        </div>
      </div>

      <div className="hidden md:flex md:justify-center">
        <div className="rounded-lg bg-white/[0.04] p-1 ring-1 ring-white/10">
          <Emblem emblem={candidate.emblem} className="h-10 w-10 lg:h-12 lg:w-12" />
        </div>
      </div>

      <div className="hidden md:flex md:justify-center">
        <VoteButton locked={locked} onClick={onVote} />
      </div>
    </motion.div>
  );
}

function VoteButton({
  locked,
  onClick,
  full = false,
}: {
  locked: boolean;
  onClick: () => void;
  full?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={locked}
      aria-label="Cast vote"
      className={`${full ? "w-auto px-6" : "px-5 lg:px-7"} group relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-700 py-2.5 text-sm font-bold uppercase tracking-[0.15em] text-white shadow-lg shadow-indigo-900/40 ring-1 ring-white/10 transition-all duration-200 hover:from-indigo-400 hover:to-indigo-600 hover:shadow-indigo-700/50 active:scale-95 disabled:cursor-not-allowed disabled:from-slate-600 disabled:to-slate-700 disabled:opacity-50 disabled:shadow-none lg:py-3 lg:text-base`}
    >
      <Vote className="h-4 w-4 lg:h-5 lg:w-5" />
      {locked ? "Locked" : "Vote"}
    </button>
  );
}
