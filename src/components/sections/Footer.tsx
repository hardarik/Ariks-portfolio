"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { navLinks, siteConfig } from "@/lib/data";
import { pixelFadeIn, viewportOnce } from "@/lib/animations";

const PixelParticles = dynamic(() => import("@/components/PixelParticles"), {
  ssr: false,
});

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden py-16"
      style={{ background: "#080c18" }}
    >
      {/* Night sky particles (stars) */}
      <PixelParticles
        count={35}
        mode="stars"
        colors={["#E8EAF6", "#B388FF", "#FFD54F"]}
        speed={0.05}
      />

      {/* Moon */}
      <div
        className="absolute top-12 right-16 w-12 h-12 rounded-full"
        style={{
          background: "#FFD54F",
          boxShadow: "0 0 20px rgba(255, 213, 79, 0.3), 0 0 60px rgba(255, 213, 79, 0.1)",
          opacity: 0.8,
        }}
      />

      {/* Ground */}
      <div
        className="absolute bottom-0 left-0 right-0 h-20"
        style={{
          background: "linear-gradient(180deg, transparent, rgba(30, 41, 59, 0.5))",
        }}
      />

      <div className="relative z-10 max-w-4xl w-full mx-auto px-6 text-center flex flex-col items-center">
        {/* Campfire scene */}
        <motion.div
          className="mb-8"
          variants={pixelFadeIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <div className="flex items-end justify-center gap-4 mb-6">
            {/* Character sitting */}
            <span className="text-3xl" style={{ filter: "drop-shadow(0 0 8px rgba(255, 183, 77, 0.3))" }}>
              🧑‍💻
            </span>

            {/* Campfire */}
            <div className="relative">
              <motion.span
                className="text-2xl inline-block"
                animate={{
                  scale: [1, 1.1, 0.95, 1.05, 1],
                  rotate: [0, -2, 2, -1, 0],
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{
                  filter: "drop-shadow(0 0 12px rgba(255, 87, 34, 0.5))",
                }}
              >
                🔥
              </motion.span>

              {/* Smoke particles */}
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{
                    left: `${8 + i * 6}px`,
                    top: "-10px",
                    width: "3px",
                    height: "3px",
                    background: "rgba(120, 144, 156, 0.4)",
                    borderRadius: 0,
                  }}
                  animate={{
                    y: [0, -40, -60],
                    opacity: [0.4, 0.2, 0],
                    x: [0, (i - 1) * 8],
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.6,
                  }}
                />
              ))}
            </div>

            {/* Laptop */}
            <span className="text-xl">💻</span>
          </div>

          {/* Thanks message */}
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "11px",
              color: "var(--pixel-cyan)",
              letterSpacing: "2px",
            }}
          >
            THANKS FOR VISITING!
          </p>
        </motion.div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white px-2 py-1"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "8px",
                color: "var(--text-muted)",
                letterSpacing: "1px",
              }}
            >
              {link.label.toUpperCase()}
            </a>
          ))}
        </div>

        {/* Social */}
        <div className="flex justify-center gap-6 mb-8">
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            style={{ color: "var(--text-secondary)", fontSize: "16px" }}
          >
            ◇ GITHUB
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
            style={{ color: "var(--text-secondary)", fontSize: "16px" }}
          >
            🔗 LINKEDIN
          </a>
        </div>

        {/* Copyright */}
        <div
          className="pt-6"
          style={{ borderTop: "1px solid rgba(79, 195, 247, 0.1)" }}
        >
          <p
            className="leading-loose"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "8px",
              color: "var(--text-muted)",
              letterSpacing: "1.5px",
            }}
          >
            SAVE & QUIT<br className="md:hidden" />
            <span className="hidden md:inline"> • </span>
            © {currentYear} ARIK SAHA<br className="md:hidden" />
            <span className="hidden md:inline"> • </span>
            ALL RIGHTS RESERVED
          </p>
        </div>
      </div>
    </footer>
  );
}
