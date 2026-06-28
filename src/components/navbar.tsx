"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "home", href: "#top" },
  { label: "projects", href: "#projects" },
  { label: "experience", href: "#experience" },
  { label: "contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy: track which section is in view
  useEffect(() => {
    const sectionIds = ["top", "projects", "experience", "contact"];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = useCallback((href: string) => {
    setMobileOpen(false);
    // Smooth scroll for hash links
    if (href.startsWith("#")) {
      const el = document.getElementById(href.slice(1));
      el?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl border-b border-border"
          : "border-b border-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <a
          href="#top"
          onClick={() => handleNavClick("#top")}
          className="flex items-center gap-2.5 font-mono text-[15px] font-semibold tracking-tight text-foreground no-underline"
        >
          <span
            className="w-2 h-2 shrink-0 rounded-full bg-accent"
            style={{ boxShadow: "0 0 12px var(--accent-glow)" }}
            aria-hidden="true"
          />
          <span>KS</span>
          <span className="font-normal text-faint">.dev</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex gap-1 items-center" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className={`py-2 px-3.5 font-mono text-[13px] rounded-md transition-colors duration-150 hover:text-foreground hover:bg-surface-2 ${
                activeSection === link.href.slice(1)
                  ? "text-accent"
                  : "text-faint"
              }`}
            >
              <span className="opacity-40 mr-px">~/</span>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex items-center justify-center w-9 h-9 border border-border-strong rounded-lg text-faint hover:border-accent hover:text-accent transition-colors duration-150"
          aria-label="Toggle menu"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path
                d="M4 4l8 8M12 4L4 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2 4h12M2 8h12M2 12h12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile slide-out nav */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm lg:hidden z-[100]"
              onClick={() => setMobileOpen(false)}
            />
            {/* Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed top-0 right-0 h-full w-[280px] z-[101] lg:hidden flex flex-col border-l border-border"
              style={{ background: "var(--background)" }}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-border">
                <a
                  href="#top"
                  onClick={() => handleNavClick("#top")}
                  className="flex items-center gap-2.5 font-mono text-[15px] font-semibold tracking-tight text-foreground no-underline"
                >
                  <span
                    className="w-2 h-2 shrink-0 rounded-full bg-accent"
                    style={{ boxShadow: "0 0 12px var(--accent-glow)" }}
                  />
                  <span>KS</span>
                  <span className="font-normal text-faint">.dev</span>
                </a>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-md text-faint hover:text-foreground transition-colors"
                  aria-label="Close menu"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path
                      d="M5 5l10 10M15 5L5 15"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
              <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`block py-3 px-4 font-mono text-[14px] rounded-md transition-colors duration-150 hover:text-foreground hover:bg-surface-2 ${
                      activeSection === link.href.slice(1)
                        ? "text-accent"
                        : "text-faint"
                    }`}
                  >
                    <span className="opacity-40 mr-px">~/</span>
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
