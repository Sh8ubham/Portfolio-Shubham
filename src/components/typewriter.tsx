"use client";

import { useState, useEffect } from "react";

interface TypewriterProps {
  text: string;
  delay?: number;
  startDelay?: number;
  className?: string;
}

export default function Typewriter({
  text,
  delay = 100,
  startDelay = 500,
  className = "",
}: TypewriterProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [started, setStarted] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [doneTyping, setDoneTyping] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReducedMotion(true);
      setDisplayedText(text);
      setDoneTyping(true);
      setStarted(true);
    }
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setReducedMotion(true);
        setDisplayedText(text);
        setDoneTyping(true);
      }
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [text]);

  // Start delay
  useEffect(() => {
    if (reducedMotion) return;
    const timer = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(timer);
  }, [startDelay, reducedMotion]);

  // Type letters
  useEffect(() => {
    if (!started || reducedMotion) return;
    if (displayedText.length < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, delay);
      return () => clearTimeout(timer);
    } else {
      setDoneTyping(true);
    }
  }, [started, displayedText, text, delay, reducedMotion]);

  // Blink cursor
  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  // Hide cursor after typing is done (after a few blinks)
  useEffect(() => {
    if (!doneTyping) return;
    // Keep blinking for 3 seconds after done, then stay visible
    // (we'll just keep it blinking indefinitely — looks good)
  }, [doneTyping]);

  return (
    <span className={className}>
      {displayedText}
      <span
        className={`inline-block w-[0.55ch] h-[1em] ml-0.5 align-[-10%] transition-opacity duration-75 ${
          showCursor ? "bg-accent" : "bg-transparent"
        }`}
        aria-hidden="true"
      />
    </span>
  );
}
