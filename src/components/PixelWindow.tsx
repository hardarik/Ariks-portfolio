"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { pixelFadeInUp, viewportOnce } from "@/lib/animations";

interface PixelWindowProps {
  title?: string;
  children: ReactNode;
  className?: string;
  color?: "blue" | "purple" | "green" | "yellow" | "cyan";
  animate?: boolean;
}

export default function PixelWindow({
  title,
  children,
  className = "",
  color = "blue",
  animate = true,
}: PixelWindowProps) {
  const borderClass =
    color === "blue"
      ? ""
      : color === "purple"
      ? "pixel-border-purple"
      : color === "green"
      ? "pixel-border-green"
      : color === "yellow"
      ? "pixel-border-yellow"
      : "pixel-border-cyan";

  const Wrapper = animate ? motion.div : "div";
  const animProps = animate
    ? {
        variants: pixelFadeInUp,
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: viewportOnce,
      }
    : {};

  return (
    <Wrapper
      className={`pixel-window ${borderClass} ${className}`}
      {...animProps}
    >
      {title && <span className="pixel-window-title">{title}</span>}
      {children}
    </Wrapper>
  );
}
