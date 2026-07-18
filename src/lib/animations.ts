// ============================================================
// Pixel RPG Animation Variants
// ============================================================

import type { Variants } from "framer-motion";

// Pixel-style stepped easing
export const pixelEase = [0.22, 1, 0.36, 1] as const;

// ---- Pixel Fade ----

export const pixelFadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export const pixelFadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: pixelEase },
  },
};

export const pixelFadeInLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: pixelEase },
  },
};

export const pixelFadeInRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: pixelEase },
  },
};

// ---- Stagger ----

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.05,
    },
  },
};

// ---- Pixel Scale ----

export const pixelScaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: pixelEase },
  },
};

// ---- Button ----

export const pixelButtonHover: Variants = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1,
    y: -2,
    transition: { duration: 0.1 },
  },
  tap: {
    y: 2,
    transition: { duration: 0.05 },
  },
};

// ---- Viewport settings ----

export const viewportOnce = {
  once: true,
  amount: 0.15 as const,
  margin: "-40px" as const,
};
