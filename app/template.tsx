"use client";

import { motion } from "motion/react";

// Cinematic page transition: an ink curtain with the badge wipes up on every route change.
// Only opacity is animated on the content so position:fixed / ScrollTrigger pins keep working.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[70] flex items-center justify-center bg-coal"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 }}
      >
        <motion.img
          src="/brand/mark-light.png"
          alt=""
          className="w-28 opacity-90 md:w-36"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: [0, 1, 0], y: [10, 0, -10] }}
          transition={{ duration: 0.9, times: [0, 0.4, 1] }}
        />
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.35 }}>
        {children}
      </motion.div>
    </>
  );
}
