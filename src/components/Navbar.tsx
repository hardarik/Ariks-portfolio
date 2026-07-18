"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { navLinks } from "@/lib/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -60% 0px" }
    );

    navLinks.forEach((link) => {
      const id = link.href.replace("#", "");
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-[9997]"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <nav className="mx-auto max-w-6xl px-4 sm:px-6 py-2">
          <div
            className="flex items-center justify-between px-4 py-2 transition-all duration-200"
            style={{
              background: isScrolled ? "rgba(15, 23, 42, 0.95)" : "transparent",
              border: isScrolled ? "2px solid rgba(79, 195, 247, 0.3)" : "2px solid transparent",
              boxShadow: isScrolled ? "0 0 15px rgba(79, 195, 247, 0.1)" : "none",
            }}
          >
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2">
              <span
                className="text-lg"
                style={{
                  fontFamily: "var(--font-heading)",
                  color: "var(--pixel-cyan)",
                  fontSize: "16px",
                }}
              >
                ► ARIK.DEV
              </span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace("#", "");
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="relative px-4 py-2 transition-colors flex items-center"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "12px",
                      letterSpacing: "0.5px",
                      color: isActive ? "var(--pixel-cyan)" : "var(--text-secondary)",
                    }}
                  >
                    {isActive && (
                      <motion.span
                        className="absolute left-0 top-1/2 -translate-y-1/2"
                        style={{ color: "var(--pixel-cyan)", fontSize: "14px" }}
                        layoutId="navArrow"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      >
                        ►
                      </motion.span>
                    )}
                    <span className="pl-5">{link.label.toUpperCase()}</span>
                  </a>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden px-3 py-2"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "12px",
                color: "var(--pixel-cyan)",
                border: "2px solid rgba(79, 195, 247, 0.3)",
                background: "rgba(15, 23, 42, 0.8)",
              }}
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label="Toggle menu"
            >
              {isMobileOpen ? "✕ CLOSE" : "☰ MENU"}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-0 z-[9996] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0"
              style={{ background: "rgba(0,0,0,0.7)" }}
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              className="absolute top-16 left-4 right-4 pixel-window"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <span className="pixel-window-title">NAVIGATION</span>
              <div className="flex flex-col gap-1 pt-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="px-4 py-3 transition-colors flex items-center"
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "14px",
                      color:
                        activeSection === link.href.replace("#", "")
                          ? "var(--pixel-cyan)"
                          : "var(--text-secondary)",
                    }}
                    onClick={() => setIsMobileOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <span className="w-6 inline-block">
                      {activeSection === link.href.replace("#", "") ? "►" : ""}
                    </span>
                    {link.label.toUpperCase()}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
