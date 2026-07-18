"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { achievements, certifications } from "@/lib/data";
import { pixelFadeInUp, staggerContainer, viewportOnce } from "@/lib/animations";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <SectionHeading title="Achievements" subtitle="Quests completed & badges earned" />

      {/* Main Achievements Grid */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full mx-auto mb-24 px-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {achievements.map((ach) => (
          <motion.div key={ach.title} className="quest-card" variants={pixelFadeInUp}>
            {/* Badge */}
            <div className="flex items-center gap-2 mb-3">
              <span
                style={{
                  fontSize: "24px",
                  filter: "drop-shadow(0 0 4px rgba(255, 213, 79, 0.5))",
                }}
              >
                🏆
              </span>
              <span className="quest-badge">✓ MILESTONE</span>
            </div>

            {/* Achievement name */}
            <h3
              className="mb-2"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "11px",
                color: "var(--text-primary)",
                lineHeight: "1.6",
              }}
            >
              {ach.title}
            </h3>

            {/* Description */}
            <p
              className="mb-4"
              style={{ color: "var(--text-secondary)", fontSize: "18px", lineHeight: "1.6" }}
            >
              {ach.description}
            </p>

            {/* XP Reward */}
            <div className="flex items-center justify-between border-t border-gray-700/50 pt-3">
              <span className="quest-xp">REWARD: +{ach.xp} XP</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Certifications Sub-grid */}
      <div className="max-w-5xl w-full mx-auto text-center mt-12 mb-12">
        <h3
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "12px",
            color: "var(--pixel-cyan)",
            letterSpacing: "2px",
          }}
        >
          ◆ CERTIFICATIONS
        </h3>
      </div>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full mx-auto px-4"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {certifications.map((cert) => (
          <motion.div key={cert.name} className="quest-card py-4 px-5" variants={pixelFadeInUp}>
            <h4
              className="mb-2"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "9px",
                color: "var(--pixel-white)",
                lineHeight: "1.5",
              }}
            >
              {cert.name}
            </h4>
            <p className="mb-3" style={{ color: "var(--text-muted)", fontSize: "16px" }}>
              {cert.issuer} • {cert.year}
            </p>
            <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-700/30">
              <span className="quest-xp text-[8px]">+ {cert.xp} XP</span>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "7px",
                    color: "var(--pixel-cyan)",
                    textDecoration: "underline",
                    textDecorationStyle: "dotted",
                    textUnderlineOffset: "4px"
                  }}
                  className="hover:text-white transition-colors"
                >
                  VIEW LOG ↗
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
