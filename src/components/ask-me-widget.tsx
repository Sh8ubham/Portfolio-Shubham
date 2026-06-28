"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* ─── FAQ lookup ─── */
interface FaqEntry {
  keywords: string[];
  answer: string;
}

const faqData: FaqEntry[] = [
  {
    keywords: ["stack", "tech", "technologies", "tools", "framework", "language"],
    answer:
      "My core stack is TypeScript / Next.js / React on the frontend, Node.js, Express, and PostgreSQL on the backend. I use Supabase for auth & database, TailwindCSS for styling, and I'm expanding into Python (Pandas, Scikit-learn) for data analytics and ML.",
  },
  {
    keywords: ["atom", "atomquest", "goal", "tracking", "audit"],
    answer:
      "AtomQuest is a role-based goal-tracking portal I built with Next.js and Supabase. It supports Employee, Manager, and Admin roles with server-side validation, lock-on-approval workflows, a full audit log, and Supabase Row Level Security for database-level isolation. It handles the complete goal lifecycle — creation, approval, quarterly check-ins with auto-scored metrics.",
  },
  {
    keywords: [
      "intern",
      "hire",
      "available",
      "open",
      "job",
      "work",
      "opportunity",
      "role",
      "position",
    ],
    answer:
      "Yes! I'm actively looking for internships and full-time roles in data analytics and full-stack development. I'm currently a third-year B.Tech student at BIT Mesra. Reach out at krshubham0801@gmail.com or connect on LinkedIn.",
  },
  {
    keywords: [
      "learn",
      "currently",
      "studying",
      "focus",
      "building",
      "working on",
    ],
    answer:
      "Right now I'm diving deeper into data analytics and ML — working with Pandas, NumPy, and Scikit-learn for model evaluation. I'm also exploring ML-driven decision-making in full-stack apps, and contributing to open source through GSSoC 2026.",
  },
  {
    keywords: ["cricscope", "ipl", "cricket", "predict"],
    answer:
      "CricScope is an IPL match outcome predictor I co-built. It covers all 10 current franchises using a Logistic Regression model trained on 2008–2024 data, achieving 81.1% cross-validation accuracy. It has an interactive Streamlit interface.",
  },
  {
    keywords: ["chat", "chatroom", "realtime", "real-time", "websocket"],
    answer:
      "My Realtime Chatroom is an ephemeral, room-based chat system with end-to-end type safety. Built with Next.js, Elysia/Eden for a fully typed backend, and Upstash Redis with TTL-based auto-expiry for automatic data lifecycle management. It supports 50+ concurrent sessions.",
  },
  {
    keywords: ["education", "college", "university", "bit", "mesra", "degree"],
    answer:
      "I'm a third-year B.Tech student at Birla Institute of Technology, Mesra (CGPA 8.5). Before that — JVM Shyamali, Ranchi for Class XII (86.4%) and St. Francis School, Ranchi for Class X (97.2%).",
  },
];

const fallbackAnswer =
  "That's a great question! I'd love to chat more about it. Head to the contact section below or email me at krshubham0801@gmail.com — I typically reply within 24 hours.";

function findAnswer(query: string): string {
  const lower = query.toLowerCase();
  for (const entry of faqData) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry.answer;
    }
  }
  return fallbackAnswer;
}

/* ─── Types ─── */
interface Message {
  role: "system" | "user" | "bot";
  text: string;
}

const suggestedPrompts = [
  "what's your tech stack?",
  "tell me about AtomQuest",
  "are you open to internships?",
  "what are you currently learning?",
];

/* ─── Component ─── */
export default function AskMeWidget() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "system", text: "connected to my portfolio — ask anything." },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  const handleSend = useCallback(
    (text: string) => {
      if (!text.trim() || isTyping) return;

      const userMsg: Message = { role: "user", text: text.trim() };
      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      // Simulate thinking delay
      setTimeout(() => {
        const answer = findAnswer(text);
        const botMsg: Message = { role: "bot", text: answer };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);
      }, 400 + Math.random() * 200);
    },
    [isTyping]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  return (
    <div className="relative bg-surface border border-border rounded-[14px] p-4 sm:p-[18px] flex flex-col min-h-[420px] lg:min-h-[460px] shadow-[0_4px_24px_-4px_rgba(0,0,0,0.5)]">
      {/* Corner brackets */}
      <span className="absolute w-[10px] h-[10px] border border-accent opacity-50 -top-px -left-px border-r-0 border-b-0 rounded-tl-sm" />
      <span className="absolute w-[10px] h-[10px] border border-accent opacity-50 -top-px -right-px border-l-0 border-b-0 rounded-tr-sm" />
      <span className="absolute w-[10px] h-[10px] border border-accent opacity-50 -bottom-px -left-px border-r-0 border-t-0 rounded-bl-sm" />
      <span className="absolute w-[10px] h-[10px] border border-accent opacity-50 -bottom-px -right-px border-l-0 border-t-0 rounded-br-sm" />

      {/* Top bar */}
      <div className="flex items-center justify-between font-mono text-[12px] text-faint border-b border-dashed border-border pb-3 mb-3.5">
        <div className="flex gap-1.5">
          <span className="w-[10px] h-[10px] rounded-full bg-border-strong" />
          <span className="w-[10px] h-[10px] rounded-full bg-border-strong" />
          <span className="w-[10px] h-[10px] rounded-full bg-border-strong" />
        </div>
        <span className="tracking-wider whitespace-nowrap">~/ask-me.sh</span>
        <span className="flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full bg-green shrink-0"
            style={{
              animation: "blip-pulse 1.6s ease-in-out infinite",
            }}
          />
          <span className="text-green">ready</span>
        </span>
      </div>

      {/* Messages area */}
      <div
        className="overflow-y-auto flex flex-col gap-3.5 pt-1 px-1 pb-3 flex-1 max-h-[280px] lg:max-h-[320px]"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "var(--border-strong) transparent",
        }}
        aria-live="polite"
        aria-label="Chat messages"
      >
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className={`text-[13px] sm:text-[14px] leading-[1.55] ${
              msg.role === "user" ? "self-end max-w-[85%]" : "max-w-[92%]"
            }`}
          >
            {msg.role === "system" && (
              <>
                <div className="font-mono text-[11px] tracking-wider mb-1 text-faint">
                  // system
                </div>
                <div className="text-muted whitespace-pre-wrap">{msg.text}</div>
              </>
            )}
            {msg.role === "user" && (
              <>
                <div className="font-mono text-[11px] tracking-wider mb-1 text-faint text-right">
                  › you
                </div>
                <div className="py-2 px-3 border border-border-strong rounded-lg bg-surface-2 text-foreground">
                  {msg.text}
                </div>
              </>
            )}
            {msg.role === "bot" && (
              <>
                <div className="font-mono text-[11px] tracking-wider mb-1 text-accent">
                  › shubham-bot
                </div>
                <div className="text-muted whitespace-pre-wrap text-pretty">
                  {msg.text}
                </div>
              </>
            )}
          </motion.div>
        ))}

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-1 items-center py-2"
            >
              <div className="font-mono text-[11px] tracking-wider text-accent mr-2">
                › shubham-bot
              </div>
              <span className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce" />
              <span
                className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              />
              <span
                className="w-1.5 h-1.5 bg-accent rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts */}
      <div className="flex flex-wrap gap-1.5 pt-2.5 pb-3 border-t border-dashed border-border">
        {suggestedPrompts.map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSend(prompt)}
            disabled={isTyping}
            className="font-mono text-[11px] sm:text-[11.5px] py-1.5 px-2.5 border rounded-full whitespace-nowrap transition-colors duration-150 text-faint border-border bg-surface-2 hover:text-accent hover:border-accent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2 py-2.5 px-3 bg-surface-2 border border-border rounded-[10px] transition-colors duration-150 focus-within:border-accent">
          <span className="font-mono text-accent text-[13px]" aria-hidden="true">
            ›
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="ask anything about shubham…"
            disabled={isTyping}
            className="flex-1 min-w-0 font-mono text-[13px] sm:text-[13.5px] text-foreground bg-transparent border-none outline-none placeholder:text-faint disabled:opacity-50"
            aria-label="Ask about Shubham"
          />
          <button
            type="submit"
            disabled={isTyping || !input.trim()}
            className="font-mono whitespace-nowrap shrink-0 transition-colors duration-150 inline-flex items-center py-1.5 px-2.5 text-[11px] tracking-wider rounded-md border border-border-strong text-faint hover:text-accent hover:border-accent cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span className="hidden sm:inline">send </span>↵
          </button>
        </div>
      </form>
    </div>
  );
}
