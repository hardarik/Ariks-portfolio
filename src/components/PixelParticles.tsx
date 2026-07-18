"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  opacity: number;
  opacityDir: number;
  life: number;
}

interface PixelParticlesProps {
  count?: number;
  colors?: string[];
  speed?: number;
  mode?: "fireflies" | "stars" | "snow" | "leaves";
  className?: string;
}

export default function PixelParticles({
  count = 25,
  colors = ["#4FC3F7", "#00E5FF", "#B388FF", "#69F0AE", "#FFD54F"],
  speed = 0.3,
  mode = "fireflies",
  className = "",
}: PixelParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
      }
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize particles
    particlesRef.current = Array.from({ length: count }, () => {
      const p: Particle = {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: mode === "stars" ? 2 : mode === "snow" ? 3 : 2 + Math.random() * 2,
        speedX: (Math.random() - 0.5) * speed,
        speedY:
          mode === "snow"
            ? Math.random() * speed + 0.2
            : mode === "leaves"
            ? Math.random() * speed * 0.5 + 0.1
            : (Math.random() - 0.5) * speed * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.6 + 0.2,
        opacityDir: Math.random() > 0.5 ? 1 : -1,
        life: Math.random() * 100,
      };
      return p;
    });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.life++;

        // Twinkle
        if (mode === "fireflies" || mode === "stars") {
          p.opacity += p.opacityDir * 0.008;
          if (p.opacity >= 0.9) p.opacityDir = -1;
          if (p.opacity <= 0.1) p.opacityDir = 1;
        }

        // Wrap around
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;
        if (p.y < -10) p.y = canvas.height + 10;
        if (p.y > canvas.height + 10) p.y = -10;

        // Draw as pixel square (no anti-aliasing)
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.fillRect(
          Math.round(p.x),
          Math.round(p.y),
          p.size,
          p.size
        );

        // Glow for fireflies
        if (mode === "fireflies" && p.opacity > 0.5) {
          ctx.globalAlpha = p.opacity * 0.2;
          ctx.fillRect(
            Math.round(p.x) - 2,
            Math.round(p.y) - 2,
            p.size + 4,
            p.size + 4
          );
        }
      });

      ctx.globalAlpha = 1;
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, [count, colors, speed, mode]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ imageRendering: "pixelated" }}
    />
  );
}
