"use client";

import { motion } from "framer-motion";
import { pixelFadeIn, viewportOnce } from "@/lib/animations";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <motion.div
      className="mb-12 text-center"
      variants={pixelFadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {/* Pixel border heading */}
      <div className="inline-block mb-3">
        <h2
          className="text-sm md:text-base px-6 py-3 relative"
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--pixel-cyan)",
            border: "2px solid var(--pixel-blue)",
            background: "rgba(15, 23, 42, 0.8)",
            boxShadow: "var(--glow-blue)",
            letterSpacing: "2px",
          }}
        >
          {title.toUpperCase()}
        </h2>
      </div>

      {subtitle && (
        <p
          className="text-base md:text-lg max-w-xl mx-auto"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
