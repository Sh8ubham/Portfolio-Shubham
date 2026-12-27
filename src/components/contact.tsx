"use client";

import { useState } from "react";
import { AnimateOnScroll } from "./animations";

const contactInfo = [
  { label: "email", value: "krshubham0801@gmail.com", href: "mailto:krshubham0801@gmail.com", accent: false },
  { label: "location", value: "Ranchi, Jharkhand, IN · GMT+5:30", accent: false },
  { label: "status", value: "open to internships & full-time roles · 2026", accent: true },
  { label: "stack", value: "TS / Next.js / Python / PostgreSQL", accent: false },
  { label: "github", value: "Sh8ubham", href: "https://github.com/Sh8ubham", accent: false },
  { label: "linkedin", value: "kumar-shubham-232b6331a", href: "https://linkedin.com/in/kumar-shubham-232b6331a", accent: false },
];

export default function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("msg") as string;

    // mailto: fallback
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:krshubham0801@gmail.com?subject=${subject}&body=${body}`;
    setFormStatus("sent");
    setTimeout(() => setFormStatus("idle"), 3000);
  };

  return (
    <section id="contact" className="relative py-20 px-6 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <AnimateOnScroll>
          <div className="flex items-baseline justify-between gap-6 mb-9 pb-5 border-b border-border">
            <div>
              <div className="font-mono text-[12px] text-faint tracking-wider">
                <span className="text-accent mr-2">04</span>GET IN TOUCH
              </div>
              <h2 className="font-mono font-medium text-[clamp(28px,3.5vw,40px)] tracking-tight text-foreground mt-2 mb-0">
                Let&apos;s build something.
              </h2>
            </div>
            <div className="font-mono text-[12px] text-faint text-right hidden sm:block">
              ~/contact
              <br />
              <span className="text-accent">● replies in &lt; 24h</span>
            </div>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8">
          {/* Left: Contact info */}
          <AnimateOnScroll delay={0.1}>
            <div className="flex flex-col gap-7">
              {/* Email highlight */}
              <a
                href="mailto:krshubham0801@gmail.com"
                className="font-mono text-[clamp(18px,2.6vw,28px)] tracking-tight text-foreground inline-block pb-1 border-b border-dashed border-border-strong transition-colors duration-200 hover:text-accent hover:border-accent"
              >
                krshubham0801@gmail.com →
              </a>

              {/* Config-style info */}
              <div className="flex flex-col gap-1">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="font-mono text-[13px] text-faint"
                  >
                    <span className="text-faint/50 mr-2.5 inline-block min-w-[72px]">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className={`hover:text-accent transition-colors ${
                          item.accent ? "text-accent" : "text-foreground"
                        }`}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className={item.accent ? "text-accent" : "text-foreground"}>
                        {item.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>

          {/* Right: Contact form */}
          <AnimateOnScroll delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="border border-border bg-surface rounded-[14px] p-5 sm:p-6"
            >
              {/* Name */}
              <div className="mb-[18px]">
                <label
                  htmlFor="name"
                  className="block font-mono text-[11px] tracking-widest text-faint mb-1.5"
                >
                  NAME<span className="text-accent ml-1">*</span>
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  className="w-full bg-background border border-border-strong rounded-lg py-[11px] px-[14px] text-[14px] text-foreground transition-colors duration-150 focus:outline-none focus:border-accent"
                />
              </div>

              {/* Email */}
              <div className="mb-[18px]">
                <label
                  htmlFor="email"
                  className="block font-mono text-[11px] tracking-widest text-faint mb-1.5"
                >
                  EMAIL<span className="text-accent ml-1">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full bg-background border border-border-strong rounded-lg py-[11px] px-[14px] text-[14px] text-foreground transition-colors duration-150 focus:outline-none focus:border-accent"
                />
              </div>

              {/* Message */}
              <div className="mb-[18px]">
                <label
                  htmlFor="msg"
                  className="block font-mono text-[11px] tracking-widest text-faint mb-1.5"
                >
                  MESSAGE<span className="text-accent ml-1">*</span>
                </label>
                <textarea
                  id="msg"
                  name="msg"
                  required
                  minLength={10}
                  maxLength={2000}
                  placeholder="What are you building?"
                  className="w-full bg-background border border-border-strong rounded-lg py-[11px] px-[14px] text-[14px] text-foreground transition-colors duration-150 focus:outline-none focus:border-accent resize-y min-h-[110px] placeholder:text-faint"
                />
              </div>

              {/* Submit */}
              <div className="flex items-center justify-between pt-1.5">
                <span className="font-mono text-[11px] text-faint/50">
                  {formStatus === "sent" ? "✓ opening email client…" : "opens mailto: client"}
                </span>
                <button
                  type="submit"
                  className="font-mono whitespace-nowrap shrink-0 transition-all duration-200 active:translate-y-px inline-flex items-center gap-2.5 py-3 px-[18px] text-[13px] tracking-tight rounded-lg border border-accent bg-accent text-on-accent font-semibold hover:bg-transparent hover:text-accent hover:shadow-[0_0_24px_-4px_var(--accent-glow)] cursor-pointer"
                >
                  <span>→</span> send message
                </button>
              </div>
            </form>
          </AnimateOnScroll>
        </div>

        {/* Footer */}
        <AnimateOnScroll delay={0.3}>
          <footer className="mt-16 pt-8 border-t border-border font-mono text-[12px] text-faint flex justify-between items-center gap-4 flex-wrap pb-8">
            <div>
              <span>© 2026 Kumar Shubham</span>
              <span className="text-faint/40">
                {" "}
                · built with Next.js & Tailwind CSS
              </span>
            </div>
            <div className="flex gap-5">
              <a
                href="https://github.com/Sh8ubham"
                className="hover:text-accent transition-colors"
              >
                github
              </a>
              <a
                href="https://linkedin.com/in/kumar-shubham-232b6331a"
                className="hover:text-accent transition-colors"
              >
                linkedin
              </a>
            </div>
          </footer>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
