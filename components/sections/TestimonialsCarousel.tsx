"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/lib/constants/site-data";
import { cn } from "@/lib/utils";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 9000);
    return () => clearInterval(id);
  }, [paused, next]);

  const current = TESTIMONIALS[index];

  return (
    <section
      className="relative bg-white py-24 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em] text-electric">
              Client Perspectives
            </p>
            <h2 className="mt-2 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl lg:text-[44px]">
              What Our{" "}
              <em className="font-editorial italic font-normal text-electric">
                Clients Say
              </em>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative mt-12 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-9">
                <Quote className="h-10 w-10 text-electric/25 mb-5" />
                <blockquote className="space-y-4 font-editorial italic text-[24px] font-medium leading-[1.42] tracking-[-0.005em] text-navy-900 sm:text-[28px] lg:text-[31px]">
                  {current.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </blockquote>
              </div>

              <div className="lg:col-span-3 flex flex-col justify-between border-t border-slate-100 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div>
                  <p className="font-display text-lg font-bold text-navy-900">
                    {current.author}
                  </p>
                  <p className="mt-1 text-[14px] text-slate-600">{current.role}</p>
                  <p className="mt-0.5 text-[14px] font-semibold text-electric">
                    {current.company}
                  </p>
                </div>

                {current.metricHighlight && (
                  <div className="mt-6 rounded-xl border border-slate-200/80 bg-surface-subtle p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">
                      Reported Context
                    </p>
                    <p className="mt-1 text-[13px] font-medium leading-snug text-navy-900">
                      {current.metricHighlight}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots indicator */}
        <div className="mt-10 flex items-center gap-2">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`View testimonial from ${t.company}`}
              className={cn(
                "h-2 rounded-full transition-all duration-300 cursor-pointer",
                i === index ? "w-8 bg-electric" : "w-2 bg-slate-300 hover:bg-slate-400"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
