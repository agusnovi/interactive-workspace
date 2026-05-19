'use client';

import { motion } from 'framer-motion';

export function WorkspaceHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
      }}
      className="relative z-10 text-center"
    >
      <div
        className="
          inline-flex
          items-center
          rounded-full
          border
          border-cyan-400/20
          bg-cyan-400/10
          px-4
          py-2
          text-sm
          text-cyan-300
        "
      >
        Interactive Workspace Simulator
      </div>

      <h1
        className="
          mx-auto
          mt-6
          max-w-5xl
          text-5xl
          font-black
          tracking-tight
          md:text-7xl
        "
      >
        Build Your Dream Workspace In Bali
      </h1>

      <p
        className="
          mx-auto
          mt-6
          max-w-2xl
          text-lg
          text-white/60
          md:text-xl
        "
      >
        Design your perfect setup visually. Pick desks, chairs, monitors, lamps,
        plants and rent instantly.
      </p>
    </motion.div>
  );
}
