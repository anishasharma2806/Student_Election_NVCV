import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Lock,
  User,
  ShieldCheck,
  ArrowRight,
  Mail,
  KeyRound,
  AlertTriangle,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";
import {
  login,
  verifyEmail,
  resetCredentials,
  type LoginResult,
} from "../lib/auth";
import { SchoolHeader } from "../components/SchoolHeader";
import { Footer } from "../components/Footer";

type Props = { onSuccess: () => void };

export function AdminLogin({ onSuccess }: Props) {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const [lockRemaining, setLockRemaining] = useState(0);
  const [loading, setLoading] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  // If login returns a lock, count it down
  useEffect(() => {
    if (lockRemaining <= 0) return;
    const id = setInterval(() => {
      setLockRemaining((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [lockRemaining]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockRemaining > 0 || loading) return;
    setLoading(true);
    setError("");
    const res: LoginResult = await login(id, password);
    setLoading(false);
    if (res.ok) {
      onSuccess();
    } else {
      setError(res.message || "Access denied.");
      setShake(true);
      setTimeout(() => setShake(false), 500);
      setPassword("");
      if (res.locked && res.remaining) {
        setLockRemaining(res.remaining);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#07152b]">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-600/10 blur-3xl" />
      </div>
      <div className="relative">
        <SchoolHeader variant="admin" />
        <main className="mx-auto max-w-md px-6 pb-24">
          <motion.form
            onSubmit={submit}
            animate={shake ? { x: [-10, 10, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-3xl p-8 shadow-2xl"
          >
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 ring-1 ring-gold/30">
                <ShieldCheck className="h-7 w-7 text-gold" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-cream">
                Control Room Login
              </h2>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-cream/50">
                Authorised personnel only
              </p>
            </div>

            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-gold/70">
              Admin ID
            </label>
            <div className="relative mb-5">
              <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cream/40" />
              <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                autoComplete="off"
                maxLength={64}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-cream placeholder-cream/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
                placeholder="Enter admin ID"
              />
            </div>

            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-gold/70">
              Password
            </label>
            <div className="relative mb-2">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cream/40" />
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                maxLength={128}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-12 text-cream placeholder-cream/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
                placeholder="Enter password"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/40 transition hover:text-cream/70"
                aria-label={showPw ? "Hide password" : "Show password"}
              >
                {showPw ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {error && (
              <p className="mb-4 flex items-start gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </p>
            )}

            {lockRemaining > 0 && (
              <p className="mb-4 flex items-center justify-center gap-2 rounded-lg bg-amber-500/10 px-4 py-2 text-sm text-amber-300">
                <Lock className="h-4 w-4" /> Locked — try again in{" "}
                {lockRemaining}s
              </p>
            )}

            <button
              type="submit"
              disabled={lockRemaining > 0 || loading}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-gold to-amber-600 py-4 font-bold uppercase tracking-[0.2em] text-ink shadow-lg shadow-amber-900/30 transition hover:from-gold-soft hover:to-amber-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" /> Verifying…
                </>
              ) : (
                <>
                  Enter Control Room
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setForgotOpen(true);
                setError("");
              }}
              className="mt-4 w-full text-center text-xs text-cream/50 underline-offset-4 transition hover:text-gold/80 hover:underline"
            >
              Forgot Admin ID / Password?
            </button>
          </motion.form>

          <p className="mt-6 flex items-center justify-center gap-2 text-center text-[11px] leading-relaxed text-cream/30">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span>
              Credentials verified server-side · brute-force protected · session
              expires after 10 min
            </span>
          </p>
        </main>
        <Footer />;
      </div>

      {forgotOpen && <ForgotPassword onClose={() => setForgotOpen(false)} />}
    </div>
  );
}

function ForgotPassword({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [email, setEmail] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newId, setNewId] = useState("");
  const [newPw, setNewPw] = useState("");
  const [msg, setMsg] = useState<{ type: "error" | "ok"; text: string } | null>(
    null,
  );
  const [loading, setLoading] = useState(false);

  const verify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    const res = await verifyEmail(email);
    setLoading(false);
    if (res.verified && res.resetToken) {
      setResetToken(res.resetToken);
      setStep(2);
    } else {
      setMsg({
        type: "error",
        text: "This email is not registered with the election control room.",
      });
    }
  };

  const reset = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);
    const res = await resetCredentials(resetToken, newId, newPw);
    setLoading(false);
    if (res.ok) {
      setStep(3);
    } else {
      setMsg({ type: "error", text: res.message });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border border-gold/30 bg-ink p-8 shadow-2xl"
      >
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/10 ring-1 ring-gold/30">
            <KeyRound className="h-5 w-5 text-gold" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-cream">
              Reset Credentials
            </h3>
            <p className="text-xs text-cream/50">
              Secure recovery via registered email
            </p>
          </div>
        </div>

        {step === 1 && (
          <form onSubmit={verify}>
            <p className="mb-4 text-sm text-cream/60">
              Enter the registered recovery email. The server will verify it
              without revealing which email is on record.
            </p>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-gold/70">
              Recovery Email
            </label>
            <div className="relative mb-4">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cream/40" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-cream placeholder-cream/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
                placeholder="you@example.com"
              />
            </div>
            {msg && (
              <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">
                {msg.text}
              </p>
            )}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 rounded-xl border border-white/15 px-4 py-3 text-sm font-medium text-cream/80 transition hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-gold to-amber-600 px-4 py-3 text-sm font-bold text-ink transition hover:from-gold-soft hover:to-amber-500 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Verify Email"
                )}
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={reset}>
            <p className="mb-4 text-sm text-cream/60">
              Email verified. Set your new Admin ID and Password below.
            </p>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-gold/70">
              New Admin ID
            </label>
            <div className="relative mb-4">
              <User className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cream/40" />
              <input
                value={newId}
                onChange={(e) => setNewId(e.target.value)}
                maxLength={64}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-cream placeholder-cream/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
                placeholder="At least 4 characters"
              />
            </div>
            <label className="mb-1 block text-xs font-medium uppercase tracking-wider text-gold/70">
              New Password
            </label>
            <div className="relative mb-4">
              <Lock className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cream/40" />
              <input
                type="password"
                value={newPw}
                onChange={(e) => setNewPw(e.target.value)}
                maxLength={128}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-cream placeholder-cream/30 outline-none transition focus:border-gold/50 focus:bg-white/10"
                placeholder="At least 6 characters"
              />
            </div>
            {msg && (
              <p className="mb-4 rounded-lg bg-red-500/10 px-4 py-2 text-sm text-red-300">
                {msg.text}
              </p>
            )}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 rounded-xl border border-white/15 px-4 py-3 text-sm font-medium text-cream/80 transition hover:bg-white/5"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-emerald-400 to-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:from-emerald-300 hover:to-emerald-500 disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  "Update Credentials"
                )}
              </button>
            </div>
          </form>
        )}

        {step === 3 && (
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 ring-4 ring-emerald-400/30">
              <ShieldCheck className="h-7 w-7 text-emerald-400" />
            </div>
            <h4 className="font-serif text-xl font-bold text-emerald-300">
              Credentials Updated
            </h4>
            <p className="mt-2 text-sm text-cream/60">
              Your new Admin ID and Password are now active. A confirmation has
              been sent to the registered recovery email. You may now log in.
            </p>
            <button
              onClick={onClose}
              className="mt-6 w-full rounded-xl bg-gradient-to-b from-gold to-amber-600 px-4 py-3 text-sm font-bold text-ink transition hover:from-gold-soft hover:to-amber-500"
            >
              Back to Login
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
