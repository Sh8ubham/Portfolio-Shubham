"use client";

import { motion } from "framer-motion";
import Typewriter from "./typewriter";
import AskMeWidget from "./ask-me-widget";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-24 sm:pt-[88px] pb-24 bg-dots overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-14 items-stretch">
          {/* ─── Left column: Hero content ─── */}
          <div>
            {/* Status pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 font-mono text-[12px] tracking-wider text-faint py-1.5 px-3 border border-border rounded-full bg-surface mb-7 whitespace-nowrap"
            >
              <span
                className="w-[7px] h-[7px] rounded-full bg-green shrink-0"
                style={{
                  animation: "blip-pulse 1.6s ease-in-out infinite",
                }}
                aria-hidden="true"
              />
              <span>
                AVAILABLE · open to internships & full-time roles
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono font-medium text-[clamp(36px,6vw,72px)] leading-[1.02] tracking-[-0.04em] mt-0 mb-5 text-foreground"
            >
              <span className="text-faint font-light">$ </span>
              hi, I&apos;m{" "}
              <br className="sm:hidden" />
              <Typewriter
                text="Shubham"
                className="text-accent"
                delay={100}
                startDelay={600}
              />
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="font-mono text-[13px] sm:text-[14px] text-faint tracking-tight mt-0 mb-7"
            >
              Full-Stack Developer | Aspiring Data Analyst | BIT Mesra
            </motion.p>

            {/* Bio paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-[16px] sm:text-[17px] leading-[1.65] text-muted max-w-[52ch] mt-0 mb-9 text-pretty"
            >
              I build full-stack systems with real{" "}
              <em className="text-accent not-italic">architectural depth</em> —
              role-based access control, audit trails, type-safe APIs.
              I&apos;m a third-year B.Tech student at BIT Mesra, an active
              open source contributor through{" "}
              <em className="text-accent not-italic">GSSoC 2026</em>, and
              I&apos;m currently exploring{" "}
              <em className="text-accent not-italic">
                data analytics and ML-driven decision-making
              </em>
              .
            </motion.p>

            {/* Buttons + social links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-3 items-center"
            >
              {/* Get in touch */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 py-3 px-[18px] font-mono text-[13px] tracking-tight rounded-lg border border-accent bg-accent text-on-accent font-semibold hover:bg-transparent hover:text-accent hover:shadow-[0_0_24px_-4px_var(--accent-glow)] transition-all duration-200 active:translate-y-px"
              >
                <span className="text-on-accent">→</span> get in touch
              </a>

              {/* ls projects */}
              <a
                href="#projects"
                className="inline-flex items-center gap-2.5 py-3 px-[18px] font-mono text-[13px] tracking-tight rounded-lg border border-border-strong bg-surface text-foreground hover:border-accent hover:text-accent transition-all duration-200 active:translate-y-px"
              >
                <span className="text-faint">$</span> ls projects/
              </a>

              {/* resume.pdf */}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 py-3 px-[18px] font-mono text-[13px] tracking-tight rounded-lg border border-border-strong bg-surface text-foreground hover:border-accent hover:text-accent transition-all duration-200 active:translate-y-px"
              >
                <span className="text-faint">↗</span> resume.pdf
              </a>

              {/* Social icons */}
              <div className="ml-auto flex gap-2">
                {/* GitHub */}
                <a
                  href="https://github.com/Sh8ubham"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="grid place-items-center w-10 h-10 border border-border-strong rounded-lg text-foreground bg-surface shrink-0 transition-all duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.05.78 2.13v3.16c0 .31.21.68.79.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/kumar-shubham-232b6331a"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid place-items-center w-10 h-10 border border-border-strong rounded-lg text-foreground bg-surface shrink-0 transition-all duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S.02 4.88.02 3.5 1.13 1 2.5 1s2.48 1.12 2.48 2.5M.22 8h4.56v14H.22zm7.5 0h4.37v1.91h.06c.61-1.15 2.1-2.36 4.32-2.36 4.62 0 5.47 3.04 5.47 7V22h-4.56v-6.61c0-1.58-.03-3.6-2.2-3.6-2.2 0-2.54 1.72-2.54 3.49V22H7.72z" />
                  </svg>
                </a>

                {/* Email */}
                <a
                  href="mailto:krshubham0801@gmail.com"
                  aria-label="Email"
                  className="grid place-items-center w-10 h-10 border border-border-strong rounded-lg text-foreground bg-surface shrink-0 transition-all duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                </a>
              </div>
            </motion.div>
          </div>

          {/* ─── Right column: Ask-Me widget ─── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <AskMeWidget />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
