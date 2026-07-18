"use client";

import { useRef, useCallback, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import PixelTypewriter from "@/components/PixelTypewriter";
import PixelButton from "@/components/PixelButton";
import { siteConfig } from "@/lib/data";
import { staggerContainer, pixelFadeInUp } from "@/lib/animations";

const PixelParticles = dynamic(() => import("@/components/PixelParticles"), {
  ssr: false,
});

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [boxPos, setBoxPos] = useState({ x: 0, y: 0 });

  const handleBoxHover = () => {
    if (typeof window !== "undefined") {
      // Calculate max distances to stay within the screen
      const maxRight = window.innerWidth * 0.7; // up to 70% of screen right
      const maxLeft = window.innerWidth * 0.05; // up to 5% left
      const maxUp = window.innerHeight * 0.4; // up to 40% up
      const maxDown = window.innerHeight * 0.4; // up to 40% down

      const randomX = Math.floor(Math.random() * (maxRight + maxLeft)) - maxLeft;
      const randomY = Math.floor(Math.random() * (maxUp + maxDown)) - maxUp;

      setBoxPos({ x: randomX, y: randomY });
    }
  };

  const scrollToProjects = useCallback(() => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const scrollToContact = useCallback(() => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "transparent" }}
    >
      {/* Pixel particles (fireflies) only for hero */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <PixelParticles
          count={20}
          mode="fireflies"
          colors={["#4FC3F7", "#B388FF", "#69F0AE", "#FFD54F"]}
          speed={0.2}
        />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 overflow-hidden">
        <video
          ref={videoRef}
          className="w-full h-full object-cover pixel-render opacity-90"
          src="/images/pixel-character.mp4"
          autoPlay
          muted
          playsInline
          onEnded={() => setShowDetails(true)}
          style={{
            filter: "drop-shadow(0 0 20px rgba(79, 195, 247, 0.2))",
          }}
        />
      </div>

      <motion.div
        className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: showDetails ? 1 : 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Left Side Playful Box */}
        <div className="absolute left-4 md:left-[10%] lg:left-[15%] top-1/2 -translate-y-1/2 flex flex-col items-start pointer-events-none max-w-sm xl:max-w-md z-30">
          <motion.div
            className="pixel-window pointer-events-auto cursor-pointer"
            onMouseEnter={handleBoxHover}
            onClick={() => alert("YOU WIN! 👾 Your cursor skills are unmatched!")}
            animate={{ x: boxPos.x, y: boxPos.y }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            style={{
              borderColor: "var(--pixel-purple)",
              padding: "16px 24px",
              background: "rgba(15, 23, 42, 0.9)",
              boxShadow: "0 0 15px rgba(179, 136, 255, 0.4)"
            }}
          >
            <p
              className="text-center"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "12px",
                color: "var(--pixel-purple)",
                lineHeight: "1.8"
              }}
            >
              CATCH ME IF <br /> YOU CAN! 👾
            </p>
          </motion.div>
        </div>

        {/* Video Overlay Container - Perfectly tracks object-cover video scale! */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full aspect-video pointer-events-none">

          {/* Typewriter Overlay to hide video's baked-in "Front end developer" text */}
          <motion.div
            className="absolute left-1/2 flex items-center justify-center pointer-events-auto z-40 rounded shadow-[0_0_15px_rgba(0,0,0,0.8)]"
            initial={{ x: "-50%", y: 0 }}
            animate={showDetails ? { x: "-50%", y: [0, -3, 0] } : { x: "-50%", y: 0 }}
            transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
            style={{
              top: "74%", /* Moved down by user request */
              width: "28%", /* Wide enough to cover original text */
              height: "7%", /* Tall enough to hide the text completely */
              background: "var(--bg-darkest)", /* Solid background to obscure video text */
              border: "2px solid var(--pixel-blue)"
            }}
          >
            {showDetails && (
              <PixelTypewriter
                strings={[
                  "Frontend Developer_",
                  "Full-Stack Engineer.",
                  "Database Developer.",
                  "React.js Enthusiast.",
                  "Building with React + FastAPI.",
                  "Creating Modern Web Apps.",
                  "AI & Computer Vision Explorer.",
                  "Open Source Learner.",
                  "Turning Ideas into Reality.",
                  "Always Learning. Always Building.",
                  "Welcome to My Pixel World.",
                ]}
                className="text-center text-[clamp(14px,1.5vw,24px)]"
                typingSpeed={70}
                deletingSpeed={35}
              />
            )}
          </motion.div>

          {/* Resume Button to hide Gemini Watermark */}
          <motion.div
            className="absolute pointer-events-auto z-40"
            style={{
              bottom: "13%",
              right: "5%"
            }}
            animate={showDetails ? { y: [0, -6, 0] } : {}}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="game-btn-blue flex items-center justify-center border-[3px]"
              style={{
                padding: "clamp(6px, 1vw, 12px) clamp(12px, 2vw, 24px)",
                fontSize: "clamp(12px, 1.5vw, 20px)",
                textShadow: "1px 1px 0 rgba(0,0,0,0.5)"
              }}
            >
              📄 RESUME
            </a>
          </motion.div>

          {/* Bottom Center Clickable Areas (Mapped exactly over video buttons) */}
          <div
            className="absolute left-1/2 -translate-x-1/2 flex flex-row pointer-events-auto justify-between"
            style={{
              bottom: "9%",  /* Shifted down to perfectly match video buttons */
              width: "36%",
              height: "7%"
            }}
          >
            {/* View Projects Interactive Overlay */}
            <motion.button
              onClick={scrollToProjects}
              className="w-[47%] h-full bg-white transition-opacity cursor-pointer rounded-xl"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.3 }}
              animate={showDetails ? { opacity: [0, 0.1, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              aria-label="View Projects"
            />

            {/* Contact Me Interactive Overlay */}
            <motion.button
              onClick={scrollToContact}
              className="w-[47%] h-full bg-white transition-opacity cursor-pointer rounded-xl"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 0.3 }}
              animate={showDetails ? { opacity: [0, 0.1, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              aria-label="Contact Me"
            />
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: showDetails ? 1 : 0 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span
          className="text-xs tracking-widest"
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "8px",
            color: "var(--text-muted)",
          }}
        >
          SCROLL
        </span>
        <motion.span
          style={{ color: "var(--pixel-cyan)", fontSize: "16px" }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          ▼
        </motion.span>
      </motion.div>
    </section>
  );
}
