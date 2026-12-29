"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { cn } from "@/lib/utils";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface ParallaxArchImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  sizes?: string;
  priority?: boolean;
  parallaxOffset?: number;
  maskReveal?: boolean;
  overlayClassName?: string;
  children?: React.ReactNode;
  caption?: string;
  tag?: string;
}

/**
 * Architectural photograph with subtle scroll-linked parallax,
 * clip-path curtain reveal, and crisp hover depth transition.
 */
export function ParallaxArchImage({
  src,
  alt,
  className,
  containerClassName,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  parallaxOffset = 28,
  maskReveal = true,
  overlayClassName,
  children,
  caption,
  tag,
}: ParallaxArchImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [-parallaxOffset, parallaxOffset]
  );

  return (
    <motion.div
      ref={wrapperRef}
      initial={
        prefersReduced || !maskReveal
          ? false
          : { clipPath: "inset(6% 0% 6% 0% round 16px)", opacity: 0.7 }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-slate-200 bg-navy-950",
        containerClassName
      )}
    >
      <motion.div
        style={{ y }}
        className="absolute inset-[-10%] will-change-transform"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(
            "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]",
            className
          )}
        />
      </motion.div>

      {/* Architectural tonal veil for cohesive brand palette */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/60 via-navy-950/10 to-transparent",
          overlayClassName
        )}
      />

      {/* Subtle blueprint frame hairlines */}
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {tag && (
        <div className="pointer-events-none absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-navy-950/65 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-cyan-soft backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-soft" />
          {tag}
        </div>
      )}

      {caption && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-200/95">
            {caption}
          </p>
        </div>
      )}

      {children}
    </motion.div>
  );
}
