"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import PixelWindow from "@/components/PixelWindow";
import { aboutText, stats, education } from "@/lib/data";
import { pixelFadeInUp, pixelFadeInLeft, pixelFadeInRight, staggerContainer, viewportOnce } from "@/lib/animations";

export default function About() {
  return (
    <section id="about" className="section relative z-10" style={{ background: "rgba(15, 23, 42, 0.4)" }}>
      <SectionHeading title="About Me" subtitle="Character stats & backstory" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 items-start">
        {/* Bio text */}
        <motion.div
          variants={pixelFadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="h-full"
        >
          <PixelWindow title="BACKSTORY" color="blue" animate={false} className="h-full flex flex-col justify-center">
            <p className="mb-6 leading-relaxed" style={{ color: "var(--text-secondary)", fontSize: "24px" }}>
              {aboutText}
            </p>
            <div className="mt-auto">
              <span style={{ fontFamily: "var(--font-heading)", fontSize: "10px", color: "var(--pixel-yellow)" }}>
                ► READY FOR NEW QUESTS
              </span>
            </div>
          </PixelWindow>
        </motion.div>

        {/* Character sheet */}
        <motion.div
          variants={pixelFadeInRight}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <PixelWindow title="CHARACTER SHEET" color="cyan" animate={false}>
            {/* Character header */}
            <div className="mb-6 pb-4" style={{ borderBottom: "1px solid rgba(79, 195, 247, 0.15)" }}>
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "14px",
                  color: "var(--pixel-cyan)",
                  marginBottom: "8px",
                }}
              >
                ARIK SAHA
              </h3>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "9px", color: "var(--text-muted)", lineHeight: "1.8" }}>
                LVL 4 • CSE STUDENT<br />WEST BENGAL, INDIA
              </p>
            </div>

            {/* Stats bars */}
            <div className="space-y-4">
              {stats.map((stat) => {
                const pct =
                  stat.label === "CGPA"
                    ? (stat.value / 10) * 100
                    : stat.label === "Graduation"
                    ? ((2026 - 2022) / (2026 - 2022)) * 100
                    : stat.label === "Projects Built"
                    ? (stat.value / 10) * 100
                    : (stat.value / 5) * 100;

                return (
                  <div key={stat.label}>
                    <div className="flex justify-between mb-2">
                      <span
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontSize: "9px",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {stat.label.toUpperCase()}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontSize: "9px",
                          color: "var(--pixel-green)",
                        }}
                      >
                        {stat.decimals > 0
                          ? stat.value.toFixed(stat.decimals)
                          : stat.value}
                        {stat.suffix}
                      </span>
                    </div>
                    <div className="pixel-bar">
                      <motion.div
                        className="pixel-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.min(pct, 100)}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </PixelWindow>
        </motion.div>
      </div>

      {/* Quest Log (Education) */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <div className="max-w-5xl mx-auto">
          <h3
            className="text-center mb-12"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "12px",
              color: "var(--pixel-yellow)",
              letterSpacing: "2px",
            }}
          >
            ★ ACADEMIC QUEST LOG ★
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Graduate Character Image */}
            <div className="md:col-span-5 flex justify-center md:justify-end">
               <motion.img 
                  src="/images/graduate.png" 
                  alt="Graduate Character"
                  className="w-48 md:w-64 lg:w-80 pixel-render drop-shadow-xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               />
            </div>

            {/* Education List */}
            <div className="md:col-span-7 space-y-4">
            {education.map((edu, index) => (
              <motion.div key={index} variants={pixelFadeInUp}>
                <div className="quest-card">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <span className="quest-badge">✓ QUEST COMPLETED</span>
                      <h4
                        className="mt-1"
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontSize: "10px",
                          color: "var(--text-primary)",
                          lineHeight: "1.5"
                        }}
                      >
                        {edu.institution}
                      </h4>
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "9px",
                        color: "var(--text-muted)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {edu.period}
                    </span>
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "16px" }}>
                    {edu.degree}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span style={{ color: "var(--pixel-green)", fontSize: "14px" }}>
                      {edu.grade}
                    </span>
                    {edu.highlight && (
                      <span className="quest-xp">REWARD: ★ {edu.highlight}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
