"use client";

import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animations";

const experiences = [
  {
    title: "Generative AI Testing Intern",
    company: "BuildFastWithAI",
    location: "Remote",
    period: "Jun 2025 – Aug 2025",
    description:
      "Evaluated 12+ AI tools, identified 40+ UX issues through structured testing, reducing developer clarification cycles by ~30%.",
  },
  {
    title: "Engineering Intern",
    company: "MECON Limited",
    location: "Ranchi",
    period: "May 2025 – Jun 2025",
    description:
      "Reviewed 20+ technical drawings and specifications across 2+ industrial projects.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 px-6 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="flex items-baseline justify-between gap-6 mb-9 pb-5 border-b border-border">
            <div>
              <div className="font-mono text-[12px] text-faint tracking-wider">
                <span className="text-accent mr-2">03</span>EXPERIENCE
              </div>
              <h2 className="font-mono font-medium text-[clamp(28px,3.5vw,40px)] tracking-tight text-foreground mt-2 mb-0">
                Work history
              </h2>
            </div>
            <div className="font-mono text-[12px] text-faint text-right hidden sm:block">
              ~/experience
              <br />
              <span className="text-faint/60">2 roles</span>
            </div>
          </div>
        </AnimateOnScroll>

        {/* Experience cards */}
        <StaggerContainer className="space-y-5">
          {experiences.map((exp) => (
            <StaggerItem key={exp.title}>
              <div className="group p-5 sm:p-6 rounded-xl border border-border bg-surface hover:border-accent/30 transition-colors duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-mono font-medium text-foreground text-[16px] sm:text-[18px] tracking-tight">
                      {exp.title}
                    </h3>
                    <p className="font-mono text-[13px] text-accent mt-0.5">
                      {exp.company}{" "}
                      <span className="text-faint">· {exp.location}</span>
                    </p>
                  </div>
                  <span className="font-mono text-[12px] text-faint whitespace-nowrap tracking-wider">
                    {exp.period}
                  </span>
                </div>
                <p className="text-[14px] text-muted leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
