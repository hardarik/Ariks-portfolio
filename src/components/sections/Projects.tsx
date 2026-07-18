"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import PixelButton from "@/components/PixelButton";
import { projects } from "@/lib/data";
import { pixelFadeInUp, staggerContainer, viewportOnce } from "@/lib/animations";

export default function Projects() {
  return (
    <section id="projects" className="section relative z-10" style={{ background: "rgba(15, 23, 42, 0.3)" }}>
      <SectionHeading title="Projects" subtitle="A selection of quests I've completed" />

      <motion.div
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="pixel-window group relative overflow-hidden"
            variants={pixelFadeInUp}
          >
            {/* Shine sweep on hover */}
            <div
              className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(79, 195, 247, 0.05), transparent)",
                animation: "shineSweep 1.5s ease-in-out",
              }}
            />

            <span className="pixel-window-title">
              PROJECT {index + 1}
            </span>

            {/* Project image placeholder */}
            <div
              className="w-full h-40 mb-6 flex items-center justify-center relative overflow-hidden rounded"
              style={{
                border: "2px solid rgba(79, 195, 247, 0.2)",
              }}
            >
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover pixel-render opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
              />
              <p
                className="absolute bottom-0 left-0 right-0 text-center bg-black/70 py-1.5"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "8px",
                  color: "var(--pixel-cyan)",
                }}
              >
                {project.title.toUpperCase()}
              </p>
            </div>

            {/* Title + Year */}
            <div className="flex items-start justify-between gap-3 mt-8 mb-2">
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "10px",
                  color: "var(--text-primary)",
                  lineHeight: "1.6",
                }}
              >
                {project.title}
              </h3>
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "8px",
                  color: "var(--pixel-yellow)",
                  whiteSpace: "nowrap",
                }}
              >
                {project.year}
              </span>
            </div>

            {/* Description */}
            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--text-secondary)", fontSize: "16px" }}
            >
              {project.description}
            </p>

            {/* Tech stack chips */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5"
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "7px",
                    color: "var(--pixel-cyan)",
                    border: "1px solid rgba(0, 229, 255, 0.3)",
                    background: "rgba(0, 229, 255, 0.05)",
                  }}
                >
                  {tech.toUpperCase()}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              {project.githubUrl && (
                <PixelButton href={project.githubUrl} variant="primary">
                  ◇ GitHub
                </PixelButton>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
