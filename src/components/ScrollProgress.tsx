"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* HP bar at top */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] z-[9998]"
        style={{ background: "var(--bg-mid)" }}
      >
        <motion.div
          className="h-full origin-left"
          style={{
            scaleX,
            background: "var(--pixel-green)",
            boxShadow: "0 0 8px rgba(105, 240, 174, 0.5)",
          }}
        />
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-6 right-6 z-50 w-10 h-10 flex items-center justify-center"
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "12px",
          color: "var(--pixel-cyan)",
          background: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(79, 195, 247, 0.3)",
          cursor: "none",
        }}
        whileHover={{
          borderColor: "var(--pixel-cyan)",
          boxShadow: "var(--glow-cyan)",
        }}
        whileTap={{ scale: 0.9 }}
        aria-label="Scroll to top"
      >
        ▲
      </motion.button>
    </>
  );
}
