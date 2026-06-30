import { motion } from "framer-motion";

type Props = {
  variant?: "voter" | "admin";
  compact?: boolean;
};

export function SchoolHeader({ variant = "voter", compact = false }: Props) {
  if (compact) {
    return (
      <header className="relative">
        <div className="relative mx-auto max-w-6xl px-4 pt-3 pb-2 text-center sm:px-6 sm:pt-4 sm:pb-3">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3"
          >
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/50" />
            <span className="text-black/70 text-[9px] font-medium tracking-[0.3em] uppercase sm:text-[10px]">
              {variant === "admin"
                ? "Election Control Room"
                : "Electronic Voting Machine"}
            </span>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/50" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-1.5 font-serif text-3xl font-bold leading-tight text-black sm:text-4xl md:text-5xl"
            style={{ fontFamily: "Cormorant Garamond, serif" }}
          >
            N.V. Chinmaya Vidyalaya, Shegaon
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-0.5 text-[10px] font-light tracking-[0.2em] uppercase text-black/70 sm:text-sm"
          >
            Student Council Elections
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-0.5 text-[10px] font-light tracking-[0.2em] uppercase text-black/70 sm:text-xs"
          >
            2026-27
          </motion.p>
        </div>
      </header>
    );
  }

  return (
    <header className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/20 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 pt-12 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          <span className="hidden sm:block h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold/80 text-xs font-medium tracking-[0.4em] uppercase">
            {variant === "admin"
              ? "Election Control Room"
              : "Electronic Voting Machine"}
          </span>
          <span className="hidden sm:block h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-4 font-serif text-4xl sm:text-5xl md:text-6xl font-bold leading-tight gold-text"
          style={{ fontFamily: "Cormorant Garamond, serif" }}
        >
          N.V. Chinmaya Vidyalaya, Shegaon
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-3 text-lg sm:text-xl md:text-2xl font-light tracking-[0.25em] uppercase text-cream/80"
        >
          Student Council Elections
        </motion.p>

        <div className="mx-auto mt-6 flex items-center justify-center gap-3">
          <span className="h-px w-24 bg-gradient-to-r from-transparent via-gold/50 to-gold/50" />
          <span className="text-gold text-lg">❖</span>
          <span className="h-px w-24 bg-gradient-to-l from-transparent via-gold/50 to-gold/50" />
        </div>
      </div>
    </header>
  );
}
