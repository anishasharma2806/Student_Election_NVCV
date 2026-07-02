import { motion } from "framer-motion";

type Props = {
  variant?: "voter" | "admin";
  compact?: boolean;
};

export function SchoolHeader({ variant = "voter", compact = false }: Props) {
  const isAdmin = variant === "admin";

  return (
    <header className="relative w-full overflow-hidden bg-white">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/30 blur-3xl" />
      </div>

      {/* 
        CRITICAL FIX: Changed to items-center and reduced padding (py-2 sm:py-3) 
        to aggressively eliminate dead vertical space. 
      */}
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-2 py-2 sm:px-4 sm:py-3 md:py-4">
        {/* LEFT: Logo - Scaled down to prevent pushing content down */}
        <div className="relative z-10 shrink-0">
          <img
            src="/chinmaya-logo.png"
            alt="Chinmaya Logo"
            className="h-14 w-auto object-contain drop-shadow-md sm:h-20 md:h-24"
          />
        </div>

        {/* CENTER: Text Block - Margins drastically reduced (mt-1 instead of mt-4) */}
        <div className="relative z-20 flex-1 px-2 text-center sm:px-4">
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2"
          >
            <span className="h-px w-4 bg-gradient-to-r from-transparent to-yellow-500/60 sm:w-10" />
            <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-yellow-600 sm:text-[10px] sm:tracking-[0.3em]">
              {isAdmin ? "Election Control Room" : "Electronic Voting Machine"}
            </span>
            <span className="h-px w-4 bg-gradient-to-l from-transparent to-yellow-500/60 sm:w-10" />
          </motion.div>

          {/* Reduced font size slightly to prevent wrapping on standard tablets */}
          <motion.h1
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-1 font-serif text-xl font-bold leading-none text-black sm:text-3xl md:text-4xl"
            style={{ fontFamily: "Cormorant Garamond, serif" }}
          >
            N.V. Chinmaya Vidyalaya, Shegaon
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-1 text-[9px] font-light uppercase tracking-[0.2em] text-gray-600 sm:text-xs"
          >
            Student Council Elections
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-1 flex items-center justify-center gap-2"
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent via-yellow-500/50 to-yellow-500/50 sm:w-12" />
            <span className="text-[10px] text-yellow-500 sm:text-sm">
              2026-27
            </span>
            <span className="h-px w-8 bg-gradient-to-l from-transparent via-yellow-500/50 to-yellow-500/50 sm:w-12" />
          </motion.div>
        </div>

        {/* RIGHT: Gurudev Photo - Scaled down to match logo height */}
        <div className="relative z-10 shrink-0">
          <img
            src="/gurudev.png"
            alt="Gurudev"
            className="h-16 w-auto object-contain drop-shadow-xl sm:h-24 md:h-28"
          />
        </div>
      </div>

      {/* Decorative gradient line */}
      <div className="relative z-30 h-1 w-full bg-gradient-to-r from-amber-400 via-emerald-500 to-indigo-500" />
    </header>
  );
}
