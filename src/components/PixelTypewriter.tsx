"use client";

import { useState, useEffect, useCallback } from "react";

interface PixelTypewriterProps {
  strings: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
  className?: string;
}

export default function PixelTypewriter({
  strings,
  typingSpeed = 80,
  deletingSpeed = 40,
  pauseTime = 1800,
  className = "",
}: PixelTypewriterProps) {
  const [text, setText] = useState("");
  const [stringIndex, setStringIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentString = strings[stringIndex];

  const tick = useCallback(() => {
    if (!isDeleting) {
      if (text.length < currentString.length) {
        setText(currentString.substring(0, text.length + 1));
      } else {
        setTimeout(() => setIsDeleting(true), pauseTime);
        return;
      }
    } else {
      if (text.length > 0) {
        setText(text.substring(0, text.length - 1));
      } else {
        setIsDeleting(false);
        setStringIndex((prev) => (prev + 1) % strings.length);
      }
    }
  }, [text, isDeleting, currentString, strings.length, pauseTime]);

  useEffect(() => {
    const timeout = setTimeout(tick, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timeout);
  }, [tick, isDeleting, deletingSpeed, typingSpeed]);

  return (
    <span className={className}>
      {text}
      <span
        className="inline-block w-[10px] h-[1.1em] ml-0.5 align-middle"
        style={{
          background: "var(--pixel-cyan)",
          animation: "cursorBlink 0.8s steps(1) infinite",
        }}
      />
    </span>
  );
}
