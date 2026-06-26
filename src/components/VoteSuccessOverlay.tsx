import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { Candidate } from "../lib/candidates";
import { Emblem } from "./Emblem";

type Props = {
  candidate: Candidate | null;
  countdown: number;
};

export function VoteSuccessOverlay({ candidate, countdown }: Props) {
  return (
    <AnimatePresence mode="wait">
      {candidate !== null && (
        <motion.div
          key="success-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Green Blink Layer */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, rgba(34,197,94,0.55), rgba(6,21,43,0.92))",
              animation: "greenBlink 1.6s ease-in-out 1",
            }}
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className="relative z-10 mx-6 w-full max-w-md rounded-3xl border border-emerald-400/40 bg-ink/90 p-8 text-center shadow-2xl backdrop-blur-xl"
          >
            {/* THE CRASH WAS HERE: Replaced the invalid array with a simple rotation start point */}
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, type: "spring", stiffness: 220 }}
              className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/15 ring-4 ring-emerald-400/40"
            >
              <CheckCircle2 className="h-12 w-12 text-emerald-400" />
            </motion.div>

            <h2 className="font-serif text-3xl font-bold text-emerald-300">
              Vote Cast Successfully
            </h2>
            <p className="mt-1 text-sm tracking-wide text-cream/60 uppercase">
              Your ballot has been recorded
            </p>

            <div className="mt-6 flex items-center justify-center gap-4 rounded-2xl bg-white/5 p-4">
              {candidate && (
                <Emblem emblem={candidate.emblem} className="h-12 w-12" />
              )}
              <div className="text-left">
                <p className="font-semibold text-lg text-cream">
                  {candidate?.name}
                </p>
                <p className="text-xs text-gold/80 tracking-wide uppercase">
                  {candidate?.position}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-xs uppercase tracking-[0.3em] text-cream/50">
                Next voter in
              </p>
              <div className="mt-2 flex items-center justify-center gap-2">
                <span className="relative z-50 block font-serif text-5xl font-bold tabular-nums text-gold">
                  {countdown}
                </span>
                <span className="text-cream/60">sec</span>
              </div>
              <div className="mx-auto mt-3 h-1.5 w-48 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-gold"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: countdown, ease: "linear" }}
                />
              </div>
              <p className="mt-3 text-xs text-cream/40">
                Voting is locked to ensure one vote per voter.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
