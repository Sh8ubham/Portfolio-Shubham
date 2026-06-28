"use client";

import { AnimateOnScroll, StaggerContainer, StaggerItem } from "./animations";

const education = [
  {
    institution: "Birla Institute of Technology, Mesra",
    degree: "B.Tech",
    detail: "CGPA 8.5",
    year: "2023–2027",
  },
  {
    institution: "JVM Shyamali, Ranchi (CBSE)",
    degree: "Class XII",
    detail: "86.4%",
    year: "2022",
  },
  {
    institution: "St. Francis School, Ranchi (ICSE)",
    degree: "Class X",
    detail: "97.2%",
    year: "2020",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <AnimateOnScroll>
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">About</h2>
          <div className="w-12 h-0.5 bg-accent mb-10" />
        </AnimateOnScroll>

        <AnimateOnScroll delay={0.1}>
          <p className="text-muted leading-relaxed text-base sm:text-lg">
            I&apos;m a third-year B.Tech student at Birla Institute of
            Technology, Mesra, building toward data analytics and ML-adjacent
            roles. I&apos;ve interned as a Generative AI Testing Intern at
            BuildFastWithAI and an Engineering Intern at MECON Limited, and
            I&apos;m an active open source contributor through GirlScript Summer
            of Code (GSSoC) 2026. I like building full-stack systems with real
            architectural depth — role-based access control, audit trails,
            type-safe APIs — over surface-level CRUD apps.
          </p>
        </AnimateOnScroll>

        {/* Education */}
        <AnimateOnScroll delay={0.2}>
          <h3 className="text-lg font-semibold mt-12 mb-6 text-foreground">
            Education
          </h3>
        </AnimateOnScroll>

        <StaggerContainer className="space-y-4">
          {education.map((edu) => (
            <StaggerItem key={edu.institution}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3 border-b border-border">
                <div>
                  <p className="font-medium text-foreground text-sm sm:text-base">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-muted">
                    {edu.degree} — {edu.detail}
                  </p>
                </div>
                <span className="text-sm text-muted font-mono">{edu.year}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
