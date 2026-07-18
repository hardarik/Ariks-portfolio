"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface PixelButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "default" | "primary";
  className?: string;
  download?: boolean;
}

export default function PixelButton({
  children,
  onClick,
  href,
  variant = "default",
  className = "",
  download,
}: PixelButtonProps) {
  const classes = `pixel-btn ${
    variant === "primary" ? "pixel-btn-primary" : ""
  } ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        download={download}
        whileHover={{ y: -2 }}
        whileTap={{ y: 2 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={classes}
      whileHover={{ y: -2 }}
      whileTap={{ y: 2 }}
    >
      {children}
    </motion.button>
  );
}
