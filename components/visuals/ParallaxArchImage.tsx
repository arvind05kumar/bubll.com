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
          "pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/35 via-transparent to-transparent",
          overlayClassName
        )}
      />

      {children}
    </motion.div>
  );
}
