// ============================================================
// Pixel RPG Portfolio — Data
// ============================================================

// ---- Site Config ----

export const siteConfig = {
  name: "Arik Saha",
  title: "Full-Stack Developer & ML Enthusiast",
  tagline: "Building reliable, well-tested software, one commit at a time.",
  email: "ariksahabrb@gmail.com",
  phone: "8016706949",
  location: "Alipurduar, West Bengal",
  github: "https://github.com/hardarik",
  linkedin: "https://www.linkedin.com/in/arik-saha-797186258",
  resumeUrl: "https://drive.google.com/file/d/14QWaQ_9rs1Q6hzAPupIofnygSGmarGHu/view?usp=sharing",
};

// ---- Navigation ----

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

// ---- About ----

export const aboutText =
  "Computer Science Engineering undergraduate (graduating 2026) with hands-on experience building full-stack web applications using React, FastAPI, Node.js, and SQL databases, plus applied machine learning projects using OpenCV, TensorFlow, and PyTorch. Skilled in REST API development, relational database design, and Git-based version control. Seeking an entry-level Frontend, Web, or Database Developer role to deliver reliable, well-tested software as part of a collaborative engineering team.";

// ---- Stats ----

export const stats = [
  { label: "CGPA", value: 8.27, suffix: "/10", decimals: 2 },
  { label: "Graduation", value: 2026, suffix: "", decimals: 0 },
  { label: "Projects Built", value: 4, suffix: null, decimals: 0 },
  { label: "Certifications", value: 3, suffix: "+", decimals: 0 },
];

// ---- Education ----

export const education = [
  {
    institution: "Coochbehar Government Engineering College",
    degree: "B.Tech in Computer Science & Engineering",
    period: "2022 – 2026",
    grade: "CGPA: 8.27 / 10",
    highlight: "Dept. Rank 1",
  },
  {
    institution: "Barabisha High School",
    degree: "Higher Secondary (XII) — Science",
    period: "2021 – 2022",
    grade: "Score: 92.4%",
    highlight: "School Rank 5",
  },
  {
    institution: "Barabisha High School",
    degree: "Secondary (X)",
    period: "2018 – 2019",
    grade: "Score: 91.7%",
    highlight: "School Rank 4",
  },
];

// ---- Skills ----

export interface Skill {
  name: string;
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python" },
      { name: "C" },
      { name: "SQL" },
      { name: "Java" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Responsive Design" },
    ],
  },
  {
    category: "Backend & APIs",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "FastAPI" },
      { name: "REST API Design" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "MySQL" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
    ],
  },
  {
    category: "ML / Computer Vision",
    skills: [
      { name: "OpenCV" },
      { name: "TensorFlow" },
      { name: "PyTorch" },
      { name: "YOLOv8" },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Docker" },
      { name: "Agile" },
      { name: "Unit Testing" },
    ],
  },
];

// ---- Projects ----

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  year: string;
  githubUrl?: string;
  imageUrl: string;
}

export const projects: Project[] = [
  {
    title: "Student Face Attendance & Sentiment Analysis System",
    description:
      "Real-time facial recognition attendance pipeline with live sentiment and attentiveness detection for classroom engagement insights. Fully containerized with Docker for seamless deployment.",
    techStack: ["React", "FastAPI", "PostgreSQL", "OpenCV", "TensorFlow", "PyTorch", "YOLOv8", "Docker"],
    year: "2026",
    githubUrl: "https://github.com/hardarik",
    imageUrl: "/images/face_attendance.png",
  },
  {
    title: "Airline Reservation System",
    description:
      "Full-stack booking platform with flight search, seat management, and MySQL-trigger-driven real-time seat availability tracking.",
    techStack: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js", "PHP", "MySQL", "REST APIs"],
    year: "2025",
    githubUrl: "https://github.com/hardarik",
    imageUrl: "/images/airline_reservation.png",
  },
  {
    title: "Weather Forecasting & Recommendation System",
    description:
      "Desktop application with live weather data and tailored clothing/activity recommendations based on current conditions.",
    techStack: ["Python", "Tkinter", "OpenWeatherMap API"],
    year: "2024",
    githubUrl: "https://github.com/hardarik",
    imageUrl: "/images/weather_forecast.png",
  },
];

// ---- Achievements ----

export interface Achievement {
  title: string;
  description: string;
  xp: number;
}

export const achievements: Achievement[] = [
  {
    title: "Department Rank 1",
    description:
      "Ranked 1st in Department by CGPA for the 2024–2025 academic session at Coochbehar Government Engineering College.",
    xp: 1000,
  },
  {
    title: "School Rank 4 in Class X",
    description:
      "Secured 4th Rank in the Secondary (Class X) Examination at Barabisha High School.",
    xp: 750,
  },
  {
    title: "Consistent Academic Excellence",
    description:
      "Maintaining a cumulative CGPA of 8.27/10 through the B.Tech program.",
    xp: 800,
  },
  {
    title: "SVMCM Scholarship",
    description:
      "Awarded the SVMCM Scholarship every year for academic performance.",
    xp: 900,
  },
];

// ---- Certifications ----

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  xp: number;
  link?: string;
}

export const certifications: Certification[] = [
  {
    name: "Data Analytics Job Simulation",
    issuer: "Deloitte Australia",
    year: "June 2025",
    xp: 600,
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_4FbyKkGQJwE24nQ4f_1749793410928_completion_certificate.pdf",
  },
  {
    name: "Cybersecurity Security Analyst Job Simulation",
    issuer: "Tata",
    year: "July 2025",
    xp: 600,
    link: "https://drive.google.com/file/d/1kxPYiWw-qHhH866DaMY_0R1uik3DSo_x/view",
  },
  {
    name: "Build Zomato Clone Using AI",
    issuer: "Cuvette",
    year: "2025",
    xp: 500,
    link: "https://drive.google.com/file/d/1yJOC726WiZ-eCna-R5KBbmgErVzOFgaH/view",
  },
];
