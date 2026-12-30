"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const SESSION_KEY = "bubll_intro_seen";

/**
 * Brief, refined brand logo entry curtain (~1.05s total, shown once per session).
 * Never blocks SSR/SEO and skips immediately under prefers-reduced-motion.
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
    }, 820);

    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="bubll-logo-intro"
          initial={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.48, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#06090e] pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="rounded-2xl bg-white/95 px-6 py-3.5 shadow-[0_20px_60px_rgba(0,102,255,0.22)]">
              <Image
                src="/logos/Bubll_automation_logo.png"
                alt="Bubll Automation"
                width={226}
                height={130}
                priority
                className="h-12 w-auto object-contain sm:h-14"
              />
            </div>

            <div className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-electric via-cyan-soft to-emerald-400"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
