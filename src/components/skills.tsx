"use client";

import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animations";

const skillGroups = [
  {
    category: "LANGUAGES",
    skills: ["Python", "JavaScript", "TypeScript", "C++", "SQL"],
  },
  {
    category: "FRONTEND",
    skills: ["React", "Next.js", "HTML", "CSS", "TailwindCSS"],
  },
  {
    category: "BACKEND",
    skills: ["Node.js", "Express", "REST APIs", "Django"],
  },
  {
    category: "DATABASES",
    skills: ["PostgreSQL", "Redis", "Supabase"],
  },
  {
    category: "ML & DATA",
    skills: ["Pandas", "NumPy", "Scikit-learn", "Model Evaluation"],
  },
  {
    category: "TOOLS",
    skills: ["Git", "GitHub", "Google Cloud", "Clerk", "Sanity"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 px-6 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="mb-9 pb-5 border-b border-border">
            <div className="font-mono text-[12px] text-faint tracking-wider">
              <span className="text-accent mr-2">03.1</span>SKILLS
            </div>
            <h2 className="font-mono font-medium text-[clamp(28px,3.5vw,40px)] tracking-tight text-foreground mt-2 mb-0">
              Tech stack
            </h2>
          </div>
        </AnimateOnScroll>

        {/* Skill groups */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <StaggerItem key={group.category}>
              <div>
                <h3 className="font-mono text-[11px] font-semibold text-accent uppercase tracking-widest mb-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[12px] text-muted bg-surface border border-border px-3 py-1.5 rounded-lg hover:bg-accent-dim hover:text-accent hover:border-accent/30 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
