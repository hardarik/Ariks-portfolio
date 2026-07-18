"use client";

import { useEffect, useRef, useCallback } from "react";

interface Sparkle {
  el: HTMLDivElement;
  life: number;
  maxLife: number;
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const sparklesRef = useRef<Sparkle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const lastSparkleTime = useRef(0);

  const createSparkle = useCallback((x: number, y: number) => {
    if (!containerRef.current) return;
    const el = document.createElement("div");
    el.className = "pixel-cursor-sparkle";
    const colors = ["#4FC3F7", "#00E5FF", "#B388FF", "#FFD54F"];
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.left = `${x + (Math.random() - 0.5) * 16}px`;
    el.style.top = `${y + (Math.random() - 0.5) * 16}px`;
    containerRef.current.appendChild(el);
    sparklesRef.current.push({ el, life: 0, maxLife: 20 });
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }

      const now = Date.now();
      if (now - lastSparkleTime.current > 80) {
        createSparkle(e.clientX, e.clientY);
        lastSparkleTime.current = now;
      }
    },
    [createSparkle]
  );

  useEffect(() => {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) return;

    window.addEventListener("mousemove", onMouseMove);

    // Animate sparkles
    const animateSparkles = () => {
      sparklesRef.current = sparklesRef.current.filter((s) => {
        s.life++;
        const progress = s.life / s.maxLife;
        s.el.style.opacity = `${1 - progress}`;
        s.el.style.transform = `translateY(${-s.life * 1.5}px) scale(${1 - progress * 0.5})`;

        if (s.life >= s.maxLife) {
          s.el.remove();
          return false;
        }
        return true;
      });
      frameRef.current = requestAnimationFrame(animateSparkles);
    };
    frameRef.current = requestAnimationFrame(animateSparkles);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(frameRef.current);
    };
  }, [onMouseMove]);

  if (
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0)
  ) {
    return null;
  }

  return (
    <>
      <div ref={cursorRef} className="pixel-cursor-main hidden md:block" />
      <div ref={containerRef} className="hidden md:block" />
    </>
  );
}
