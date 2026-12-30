"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const SESSION_KEY = "bubll_intro_seen";

/**
 * Brief circular brand logo intro (~1.1s total, shown once per session).
 * Draws an animated ring around the circular Bubll emblem, then closes in a smooth circle iris.
 */
export function LogoEntryPreloader() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage restrictions
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 860);

    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="bubll-logo-intro"
          initial={{ clipPath: "circle(150% at 50% 50%)", opacity: 1 }}
          exit={{ clipPath: "circle(0% at 50% 50%)", opacity: 0.92 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#06090e] pointer-events-none"
        >
          <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
            {/* Soft expanding concentric ripples */}
            <motion.span
              initial={{ scale: 0.72, opacity: 0.55 }}
              animate={{ scale: 1.42, opacity: 0 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-4 rounded-full border border-cyan-soft/45"
            />
            <motion.span
              initial={{ scale: 0.65, opacity: 0.45 }}
              animate={{ scale: 1.24, opacity: 0 }}
              transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-6 rounded-full border border-electric/50"
            />

            {/* Animated circular SVG progress ring */}
            <svg
              viewBox="0 0 180 180"
              className="absolute inset-0 h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="introRingGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0066FF" />
                  <stop offset="55%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#34D399" />
                </linearGradient>
              </defs>
              <circle
                cx="90"
                cy="90"
                r="78"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              />
              <motion.circle
                cx="90"
                cy="90"
                r="78"
                fill="none"
                stroke="url(#introRingGrad)"
                strokeWidth="2.8"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            {/* Circular logo emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.76 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-28 w-28 items-center justify-center rounded-full bg-white/95 p-4 shadow-[0_16px_50px_rgba(0,102,255,0.28)] sm:h-32 sm:w-32 sm:p-5"
            >
              <Image
                src="/logos/Bubll_automation_logo.png"
                alt="Bubll Automation"
                width={226}
                height={130}
                priority
                className="h-auto w-full object-contain"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
