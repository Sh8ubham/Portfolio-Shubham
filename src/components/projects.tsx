"use client";

import { motion } from "framer-motion";
import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animations";

interface Project {
  number: string;
  title: string;
  year: string;
  role: string;
  oneLiner: string;
  tech: string[];
  live?: string;
  github: string;
}

const projects: Project[] = [
  {
    number: "01",
    title: "AtomQuest",
    year: "2026",
    role: "Full-Stack Engineer",
    oneLiner:
      "Role-based goal-tracking portal with audit logging and database-level data isolation across Employee, Manager, and Admin roles.",
    tech: ["Next.js", "Supabase", "PostgreSQL", "Row Level Security"],
    live: "https://atom-eight-xi.vercel.app/",
    github: "https://github.com/Sh8ubham/Atom",
  },
  {
    number: "02",
    title: "CricScope",
    year: "2025",
    role: "ML Engineer",
    oneLiner:
      "IPL match outcome predictor covering all 10 franchises, 81.1% cross-validation accuracy via Logistic Regression.",
    tech: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    github: "https://github.com/Arnav-Singh-5080/CricScope",
  },
  {
    number: "03",
    title: "Realtime Chatroom",
    year: "2025",
    role: "Full-Stack Developer",
    oneLiner:
      "Ephemeral, room-based chat infrastructure with end-to-end type safety and TTL-based auto-expiry.",
    tech: ["Next.js", "TypeScript", "Elysia", "Eden", "Upstash Redis"],
    live: "https://realtime-chatroom-nine.vercel.app/",
    github: "https://github.com/Sh8ubham/realtime-chatroom",
  },
  {
    number: "04",
    title: "Agri Vision",
    year: "2025",
    role: "Backend / QA Engineer",
    oneLiner:
      "Raised weather-service test coverage from 79% to 98%, validating multi-provider fallback logic.",
    tech: ["Python", "Pytest", "OpenWeatherMap API"],
    github: "https://github.com/neeru24/Agri-Vision",
  },
  {
    number: "05",
    title: "Hrishabh's Portfolio",
    year: "2025",
    role: "Freelance Web Developer",
    oneLiner:
      "Designed and built a complete personal portfolio website for a friend, from structure to deployment.",
    tech: ["Next.js", "TailwindCSS"],
    live: "https://hrishabhportfolio.vercel.app/",
    github: "https://github.com/Sh8ubham/Portfolio-asmajik",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 px-6 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="flex items-baseline justify-between gap-6 mb-9 pb-5 border-b border-border">
            <div>
              <div className="font-mono text-[12px] text-faint tracking-wider">
                <span className="text-accent mr-2">02</span>FEATURED WORK
              </div>
              <h2 className="font-mono font-medium text-[clamp(28px,3.5vw,40px)] tracking-tight text-foreground mt-2 mb-0">
                Selected projects
              </h2>
            </div>
            <div className="font-mono text-[12px] text-faint text-right hidden sm:block">
              ~/projects/featured
              <br />
              <span className="text-faint/60">5 of 5 visible</span>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Project cards grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-[18px]">
          {projects.map((project) => (
            <StaggerItem key={project.number}>
              <motion.article
                className="relative flex flex-col border border-border rounded-xl bg-surface p-5 sm:p-[22px] min-h-[280px] overflow-hidden transition-all duration-200 hover:border-accent hover:-translate-y-0.5 group"
                whileHover={{ scale: 1.005 }}
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_100%_0%,var(--accent-dim),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Number tag */}
                <div className="font-mono text-[11px] text-accent tracking-widest relative z-[1]">
                  [{project.number}]
                </div>

                {/* Title */}
                <h3 className="font-mono text-[20px] sm:text-[22px] tracking-tight text-foreground mt-3.5 mb-1.5 font-medium relative z-[1]">
                  {project.title}
                </h3>

                {/* Year + Role */}
                <div className="font-mono text-[11.5px] text-faint mb-3.5 flex items-center gap-2 relative z-[1]">
                  <span>{project.year}</span>
                  <span className="text-faint/40">·</span>
                  <span>{project.role}</span>
                </div>

                {/* Description */}
                <p className="text-[14px] text-muted leading-[1.55] mb-[18px] text-pretty relative z-[1]">
                  {project.oneLiner}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto mb-3.5 relative z-[1]">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10.5px] text-faint bg-surface-2 border border-border px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3.5 pt-3.5 border-t border-dashed border-border relative z-[1]">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[13px] text-faint hover:text-accent transition-colors duration-150 inline-flex items-center gap-1.5"
                    >
                      ↗ live
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[13px] text-faint hover:text-accent transition-colors duration-150 inline-flex items-center gap-1.5"
                  >
                    ↗ source
                  </a>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom terminal line */}
        <AnimateOnScroll delay={0.2}>
          <div className="mt-10 pt-7 border-t border-dashed border-border">
            <span className="font-mono text-[13px] text-faint">
              <span className="text-faint/50">$ </span>ls -al /projects
              <span className="text-faint/40 ml-3 text-[11.5px]">
                // list all projects
              </span>
            </span>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
