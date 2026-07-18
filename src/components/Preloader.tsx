"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const loadingSteps = [
  { text: "Loading Assets", duration: 1000 },
  { text: "Loading Character", duration: 1200 },
  { text: "Entering Portfolio", duration: 800 },
];

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stepTimeout: NodeJS.Timeout;
    let progressInterval: NodeJS.Timeout;

    const runStep = (currentStep: number) => {
      if (currentStep >= loadingSteps.length) {
        setTimeout(() => setIsLoading(false), 400);
        return;
      }

      setStep(currentStep);
      setProgress(0);

      const duration = loadingSteps[currentStep].duration;
      const increment = 100 / (duration / 50);

      progressInterval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + increment;
          if (next >= 100) {
            clearInterval(progressInterval);
            return 100;
          }
          return next;
        });
      }, 50);

      stepTimeout = setTimeout(() => {
        clearInterval(progressInterval);
        setProgress(100);
        runStep(currentStep + 1);
      }, duration);
    };

    const initTimeout = setTimeout(() => runStep(0), 300);

    return () => {
      clearTimeout(initTimeout);
      clearTimeout(stepTimeout);
      clearInterval(progressInterval);
    };
  }, []);

  const renderProgressBar = (pct: number) => {
    const filled = Math.floor(pct / 5);
    const empty = 20 - filled;
    return "█".repeat(filled) + "░".repeat(empty);
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center"
          style={{ background: "#0a0e1a" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* CRT border glow */}
          <div
            className="absolute inset-4 pointer-events-none"
            style={{
              border: "2px solid rgba(79, 195, 247, 0.1)",
              boxShadow: "inset 0 0 60px rgba(0, 0, 0, 0.8)",
            }}
          />

          <div className="text-center max-w-md px-4">
            {/* System header */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-12"
            >
              <p
                className="text-xs mb-1 tracking-widest"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--pixel-cyan)",
                }}
              >
                ARIK SAHA
              </p>
              <p
                className="text-xs"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--pixel-gray)",
                  fontSize: "8px",
                }}
              >
                PORTFOLIO v1.0
              </p>
            </motion.div>

            {/* Loading steps */}
            <div className="space-y-6">
              {loadingSteps.map((s, i) => (
                <motion.div
                  key={s.text}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: i <= step ? 1 : 0.2 }}
                  transition={{ duration: 0.2 }}
                >
                  <p
                    className="text-left mb-1"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "10px",
                      color:
                        i < step
                          ? "var(--pixel-green)"
                          : i === step
                          ? "var(--pixel-cyan)"
                          : "var(--pixel-gray)",
                    }}
                  >
                    {i < step ? "✓ " : "> "}
                    {s.text}...
                  </p>
                  <p
                    className="text-left font-mono tracking-wider"
                    style={{
                      color:
                        i < step
                          ? "var(--pixel-green)"
                          : i === step
                          ? "var(--pixel-blue)"
                          : "var(--text-muted)",
                      fontSize: "14px",
                    }}
                  >
                    {renderProgressBar(
                      i < step ? 100 : i === step ? progress : 0
                    )}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Bottom text */}
            <motion.p
              className="mt-12 text-xs"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "8px",
                color: "var(--text-muted)",
              }}
              animate={{ opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              PRESS ANY KEY TO CONTINUE
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
