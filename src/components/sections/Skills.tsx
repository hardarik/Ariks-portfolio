"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { skillCategories } from "@/lib/data";
import { pixelFadeInUp, staggerContainer, staggerFast, viewportOnce } from "@/lib/animations";
import {
  SiPython,
  SiC,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiOpencv,
  SiTensorflow,
  SiPytorch,
  SiGit,
  SiGithub,
  SiDocker,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  FaJava,
  FaDatabase,
  FaMobileAlt,
  FaServer,
  FaEye,
  FaUsers,
  FaVial,
} from "react-icons/fa";

const categoryIcons: Record<string, string> = {
  Languages: "⚔",
  Frontend: "🛡",
  "Backend & APIs": "⚙",
  Databases: "📦",
  "ML / Computer Vision": "🧪",
  Tools: "🔧",
};

const categoryColors: Record<string, string> = {
  Languages: "var(--pixel-blue)",
  Frontend: "var(--pixel-cyan)",
  "Backend & APIs": "var(--pixel-purple)",
  Databases: "var(--pixel-yellow)",
  "ML / Computer Vision": "var(--pixel-green)",
  Tools: "var(--pixel-orange)",
};

const skillIconMap: Record<string, React.ReactNode> = {
  Python: <SiPython />,
  C: <SiC />,
  SQL: <FaDatabase />,
  Java: <FaJava />,
  HTML: <SiHtml5 />,
  CSS: <SiCss />,
  JavaScript: <SiJavascript />,
  React: <SiReact />,
  HTML5: <SiHtml5 />,
  CSS3: <SiCss />,
  "Responsive Design": <FaMobileAlt />,
  "Node.js": <SiNodedotjs />,
  "Express.js": <SiExpress />,
  FastAPI: <SiFastapi />,
  "REST API Design": <FaServer />,
  MySQL: <SiMysql />,
  PostgreSQL: <SiPostgresql />,
  MongoDB: <SiMongodb />,
  OpenCV: <SiOpencv />,
  TensorFlow: <SiTensorflow />,
  PyTorch: <SiPytorch />,
  YOLOv8: <FaEye />,
  Git: <SiGit />,
  GitHub: <SiGithub />,
  "VS Code": <VscVscode />,
  Docker: <SiDocker />,
  Agile: <FaUsers />,
  "Unit Testing": <FaVial />,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeading title="Inventory" subtitle="Skills & abilities collected on the journey" />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.category}
            className="pixel-window"
            style={{
              borderColor: categoryColors[category.category] || "var(--pixel-blue)",
              boxShadow: `0 0 12px ${categoryColors[category.category]}22`,
            }}
            variants={pixelFadeInUp}
          >
            <span className="pixel-window-title" style={{ color: categoryColors[category.category] }}>
              {categoryIcons[category.category] || "◆"} {category.category.toUpperCase()}
            </span>

            <motion.div
              className="grid grid-cols-2 gap-2 pt-2"
              variants={staggerFast}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
            >
              {category.skills.map((skill) => (
                <motion.div
                  key={skill.name}
                  className="skill-item"
                  variants={pixelFadeInUp}
                >
                  <div
                    className="skill-icon w-8 h-8 flex items-center justify-center text-2xl"
                    style={{
                      color: categoryColors[category.category],
                      textShadow: `0 0 8px ${categoryColors[category.category]}60`,
                    }}
                  >
                    {skillIconMap[skill.name] || "◆"}
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "7px",
                      color: "var(--text-secondary)",
                      textAlign: "center",
                      lineHeight: "1.4",
                    }}
                  >
                    {skill.name.toUpperCase()}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
