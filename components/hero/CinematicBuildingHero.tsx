"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { COMPANY_STATS, SITE_CONFIG } from "@/lib/constants/site-data";
import { MagneticButton } from "@/components/animations/MotionPrimitives";

interface CutawayHotspot {
  id: string;
  label: string;
  detail: string;
  x: string;
  y: string;
  color: string;
  align: "left" | "right";
}

// Precisely positioned over each glowing zone in public/images/smart-building-cutaway.jpg
const CUTAWAY_HOTSPOTS: CutawayHotspot[] = [
  {
    id: "roof",
    label: "Solar · Wind · HVAC Roof",
    detail: "PV arrays, chillers & rooftop telemetry",
    x: "56%",
    y: "11%",
    color: "#38BDF8",
    align: "right",
  },
  {
    id: "lighting",
    label: "Lighting & Thermal Zones",
    detail: "Daylight dimming & comfort control",
    x: "67%",
    y: "35%",
    color: "#FBBF24",
    align: "right",
  },
  {
    id: "occupancy",
    label: "Smart Occupancy Suites",
    detail: "Live utilisation & room booking API",
    x: "67%",
    y: "50%",
    color: "#C084FC",
    align: "right",
  },
  {
    id: "hvac",
    label: "HVAC & Air Quality",
    detail: "CO₂, humidity & automated FDD rules",
    x: "65%",
    y: "60%",
    color: "#22D3EE",
    align: "right",
  },
  {
    id: "energy",
    label: "Energy & Sustainability",
    detail: "Sub-metering, AMR & carbon tracking",
    x: "63%",
    y: "71%",
    color: "#34D399",
    align: "right",
  },
  {
    id: "safety",
    label: "Core Safety & Power Riser",
    detail: "Fire panels, alarms & main distribution",
    x: "41%",
    y: "42%",
    color: "#F97316",
    align: "left",
  },
  {
    id: "water",
    label: "Water & Data Conduit",
    detail: "Leak detection & encrypted IoT bus",
    x: "46.5%",
    y: "57%",
    color: "#38BDF8",
    align: "left",
  },
  {
    id: "lobby",
    label: "Access Control & EV Lobby",
    detail: "Mobile credentials & smart charging bay",
    x: "35%",
    y: "83%",
    color: "#60A5FA",
    align: "left",
  },
];

// Color accents harmonising the verified spec cards with the cutaway floors
const LEFT_ACCENTS = ["#FBBF24", "#22D3EE", "#34D399"];
const RIGHT_ACCENTS = ["#F97316", "#C084FC", "#38BDF8"];

/**
 * Full-bleed cinematic architectural hero:
 * - Landing (0%): Real exterior building photograph with bold editorial typography overlaid.
 * - Scroll 10% -> 44%: Text lifts cleanly away; exterior photo dissolves into the
 *   photorealistic smart building cutaway in subtle 3D perspective with live riser pulses
 *   and interactive floor beacons.
 * - Scroll 50% -> 100%: Verified Bubll company specs animate cleanly around the open cutaway.
 */
export function CinematicBuildingHero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSpot, setActiveSpot] = useState<string | null>("hvac");
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 105,
    damping: 26,
    mass: 0.35,
  });

  // Live subtle pointer tilt for sculptural 3D feel on desktop
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltY = useSpring(useTransform(mouseX, [-1, 1], [-5.5, 5.5]), {
    stiffness: 120,
    damping: 22,
  });
  const tiltX = useSpring(useTransform(mouseY, [-1, 1], [4.5, -4.5]), {
    stiffness: 120,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    mouseX.set((e.clientX / window.innerWidth) * 2 - 1);
    mouseY.set((e.clientY / window.innerHeight) * 2 - 1);
  };

  // Exterior real photograph dissolves as user scrolls into cutaway reveal
  const photoOpacity = useTransform(smoothProgress, [0, 0.16, 0.44], [1, 0.88, 0]);
  const photoScale = useTransform(smoothProgress, [0, 0.44], [1, 1.14]);

  // Cutaway building sweeps forward from deep 3D perspective into crisp hero framing
  const cutawayOpacity = useTransform(smoothProgress, [0.1, 0.38], [0, 1]);
  const cutawayScale = useTransform(smoothProgress, [0.1, 0.56, 1], [0.76, 1.0, 1.03]);
  const cutawayY = useTransform(smoothProgress, [0.1, 0.56], [70, 0]);
  const cutawayRotateX = useTransform(smoothProgress, [0.1, 0.52], [11, 0]);

  // Hero headline lifts & clears cleanly off the building
  const heroTextOpacity = useTransform(smoothProgress, [0, 0.14, 0.28], [1, 0.9, 0]);
  const heroTextY = useTransform(smoothProgress, [0, 0.28], [0, -68]);
  const heroTextScale = useTransform(smoothProgress, [0, 0.28], [1, 0.95]);
  const heroPointer = useTransform(smoothProgress, (v) => (v > 0.24 ? "none" : "auto"));

  // Bottom scroll cue fades immediately on scroll
  const cueOpacity = useTransform(smoothProgress, [0, 0.1], [1, 0]);

  // Revealed cutaway stage header + beacons + specs
  const overlayOpacity = useTransform(smoothProgress, [0.42, 0.58], [0, 1]);
  const stageBadgeY = useTransform(smoothProgress, [0.42, 0.58], [16, 0]);

  const statsOpacity = useTransform(smoothProgress, [0.5, 0.68], [0, 1]);
  const statsLeftX = useTransform(smoothProgress, [0.5, 0.72], [-40, 0]);
  const statsRightX = useTransform(smoothProgress, [0.5, 0.72], [40, 0]);
  const statsBottomY = useTransform(smoothProgress, [0.52, 0.72], [28, 0]);

  const barScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const leftStats = COMPANY_STATS.slice(0, 3);
  const rightStats = COMPANY_STATS.slice(3, 6);
  const focusedSpot = CUTAWAY_HOTSPOTS.find((s) => s.id === activeSpot) ?? null;

  // Reduced-motion static layout
  if (prefersReduced) {
    return (
      <section className="relative bg-[#06090e] text-white">
        <div className="relative flex min-h-[88svh] items-end overflow-hidden pt-28 pb-16">
          <Image
            src="/images/sustainability-architecture.jpg"
            alt="Modern sustainable smart building with glass curtain wall and planted terraces"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06090e] via-[#06090e]/65 to-[#06090e]/35" />
          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.22em] text-cyan-soft">
              Bubll Automation · Smart Building Technology
            </p>
            <h1 className="mt-4 max-w-4xl font-avenue text-4xl font-medium leading-[1.04] tracking-[-0.02em] sm:text-6xl">
              Transforming Buildings Into{" "}
              <em className="font-editorial italic font-normal text-cyan-soft">
                Intelligent, Connected
              </em>{" "}
              Environments.
            </h1>
            <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-slate-200">
              Unlock intelligent building automation, real-time analytics and
              connected infrastructure. Reduce energy consumption, operating
              costs and carbon footprint by an average of{" "}
              <strong className="text-white">25%</strong>.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6 relative mx-auto aspect-square w-full max-w-[520px]">
            <Image
              src="/images/smart-building-cutaway.jpg"
              alt="Photorealistic cutaway cross-section of a connected smart office building"
              fill
              sizes="(max-width: 1024px) 100vw, 520px"
              className="object-contain [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_96%)]"
            />
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-5 sm:grid-cols-3">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.id} className="border-l border-cyan-soft/40 pl-4">
                <p className="font-avenue text-3xl font-semibold text-white tabular-nums">
                  {stat.prefix ?? ""}
                  {stat.value.toLocaleString("en-GB")}
                  {stat.suffix}
                </p>
                <p className="mt-1 text-[12.5px] font-semibold text-slate-200">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={trackRef}
      onMouseMove={handleMouseMove}
      aria-label="Bubll Automation smart building hero"
      className="relative h-[285vh] bg-[#06090e] text-white"
    >
      {/* Sticky full-viewport stage matched to the cutaway's exact deep obsidian tone */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#06090e]">
        {/* Subtle blueprint grid atmosphere behind cutaway */}
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-35" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.14),transparent_62%)]" />

        {/* LAYER 1: Real Full-Bleed Exterior Architectural Photograph (Landing) */}
        <motion.div
          style={{ opacity: photoOpacity, scale: photoScale }}
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          <Image
            src="/images/sustainability-architecture.jpg"
            alt="Modern sustainable commercial smart building with glass curtain wall and planted terraces"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06090e]/95 via-[#06090e]/55 to-[#06090e]/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06090e]/82 via-[#06090e]/35 to-transparent" />
        </motion.div>

        {/* LAYER 2: Photorealistic Smart Building Cutaway in True 3D Perspective */}
        <div
          style={{ perspective: "1500px" }}
          className="absolute inset-0 z-10 flex items-center justify-center px-4 pt-14 pb-20 sm:pt-16 sm:pb-12"
        >
          <motion.div
            style={{
              opacity: cutawayOpacity,
              scale: cutawayScale,
              y: cutawayY,
              rotateX: cutawayRotateX,
              transformStyle: "preserve-3d",
            }}
            className="relative h-[68svh] max-h-[780px] aspect-square w-auto max-w-[92vw] sm:h-[80svh] lg:h-[84svh] will-change-transform"
          >
            {/* Inner pointer-reactive subtle 3D tilt wrapper */}
            <motion.div
              style={{
                rotateX: tiltX,
                rotateY: tiltY,
                transformStyle: "preserve-3d",
              }}
              className="relative h-full w-full will-change-transform"
            >
              {/* Soft ambient floor glow right under cutaway */}
              <div className="pointer-events-none absolute inset-x-[18%] bottom-[4%] h-16 rounded-full bg-cyan-accent/25 blur-3xl" />

              {/* Seamless masked photorealistic cutaway building */}
              <Image
                src="/images/smart-building-cutaway.jpg"
                alt="Photorealistic isometric cutaway cross-section of a connected smart commercial building with color-coded floor systems, solar rooftop, wind turbines, HVAC, vertical energy and water risers, and EV charging lobby"
                fill
                priority
                sizes="(max-width: 768px) 95vw, (max-width: 1280px) 75vw, 800px"
                className="object-contain select-none [mask-image:radial-gradient(ellipse_at_center,black_58%,rgba(0,0,0,0.85)_74%,transparent_96%)]"
              />

              {/* Animated Live Riser Energy & Water Pulses overlaid precisely on the core shafts */}
              <motion.svg
                style={{ opacity: overlayOpacity }}
                viewBox="0 0 100 100"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <filter id="riserBloom" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="1.1" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                {/* Coral-red safety/power vertical pulse */}
                <path
                  id="hero-red-riser"
                  d="M 41.5 76 L 41.5 23 L 37.5 19"
                  fill="none"
                  stroke="#FB923C"
                  strokeWidth="0.45"
                  strokeOpacity="0.4"
                />
                <circle r="0.85" fill="#FDE047" filter="url(#riserBloom)">
                  <animateMotion dur="3.1s" repeatCount="indefinite">
                    <mpath href="#hero-red-riser" />
                  </animateMotion>
                </circle>
                <circle r="0.7" fill="#FB7185" filter="url(#riserBloom)">
                  <animateMotion dur="3.1s" begin="1.55s" repeatCount="indefinite">
                    <mpath href="#hero-red-riser" />
                  </animateMotion>
                </circle>

                {/* Electric cyan water/HVAC/IoT data vertical pulse */}
                <path
                  id="hero-cyan-riser"
                  d="M 46.5 79 L 46.5 26"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="0.45"
                  strokeOpacity="0.4"
                />
                <circle r="0.85" fill="#E0F2FE" filter="url(#riserBloom)">
                  <animateMotion dur="2.7s" repeatCount="indefinite">
                    <mpath href="#hero-cyan-riser" />
                  </animateMotion>
                </circle>
                <circle r="0.7" fill="#22D3EE" filter="url(#riserBloom)">
                  <animateMotion dur="2.7s" begin="1.35s" repeatCount="indefinite">
                    <mpath href="#hero-cyan-riser" />
                  </animateMotion>
                </circle>
              </motion.svg>

              {/* Interactive Glowing Floor Beacons over the real cutaway */}
              <motion.div
                style={{ opacity: overlayOpacity }}
                className="hidden sm:block absolute inset-0"
              >
                {CUTAWAY_HOTSPOTS.map((spot) => {
                  const isActive = activeSpot === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onMouseEnter={() => setActiveSpot(spot.id)}
                      onFocus={() => setActiveSpot(spot.id)}
                      onClick={() => setActiveSpot(spot.id)}
                      aria-label={`${spot.label}: ${spot.detail}`}
                      style={{ left: spot.x, top: spot.y }}
                      className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-1.5 focus-visible:outline-none"
                    >
                      <span
                        className="absolute inset-0 rounded-full animate-sensor-pulse opacity-65"
                        style={{ backgroundColor: spot.color }}
                      />
                      <span
                        className="relative flex h-3 w-3 items-center justify-center rounded-full border border-white/90 shadow-lg transition-transform duration-200 group-hover:scale-125"
                        style={{
                          backgroundColor: isActive ? "#FFFFFF" : spot.color,
                          boxShadow: `0 0 14px ${spot.color}`,
                        }}
                      />
                    </button>
                  );
                })}

                {/* Active Hotspot Crisp Micro Callout */}
                <AnimatePresence mode="wait">
                  {focusedSpot && (
                    <motion.div
                      key={focusedSpot.id}
                      initial={{ opacity: 0, y: 6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      style={{
                        left: focusedSpot.x,
                        top: focusedSpot.y,
                      }}
                      className={
                        focusedSpot.align === "right"
                          ? "pointer-events-none absolute ml-4 -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#06090e]/85 px-3 py-2 backdrop-blur-md shadow-xl"
                          : "pointer-events-none absolute -ml-4 -translate-x-full -translate-y-1/2 whitespace-nowrap rounded-lg border border-white/15 bg-[#06090e]/85 px-3 py-2 text-right backdrop-blur-md shadow-xl"
                      }
                    >
                      <p
                        className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]"
                        style={{ color: focusedSpot.color }}
                      >
                        {focusedSpot.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-200">
                        {focusedSpot.detail}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* LAYER 3: Editorial Text Overlaid Directly on the Building at Landing */}
        <motion.div
          style={{
            opacity: heroTextOpacity,
            y: heroTextY,
            scale: heroTextScale,
            pointerEvents: heroPointer,
          }}
          className="absolute inset-0 z-20 flex flex-col justify-end pb-14 pt-28 sm:justify-center sm:pb-0"
        >
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-cyan-soft" />
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-soft sm:text-[12px]">
                  Bubll Automation · Smart Building Technology
                </p>
              </div>

              <h1 className="mt-5 font-avenue text-[42px] font-medium leading-[1.02] tracking-[-0.02em] text-white sm:text-[62px] lg:text-[74px] drop-shadow-[0_6px_30px_rgba(4,13,26,0.65)]">
                Transforming Buildings{" "}
                <span className="block sm:inline">Into</span>{" "}
                <em className="font-editorial italic font-normal text-cyan-soft/95 tracking-[-0.01em] text-[1.08em]">
                  Intelligent, Connected
                </em>{" "}
                Environments.
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.68] text-slate-200/95 sm:text-[18px] drop-shadow-[0_2px_18px_rgba(4,13,26,0.75)]">
                Unlock intelligent building automation, real-time analytics and
                connected infrastructure. Reduce energy consumption, operating
                costs and carbon footprint by an average of{" "}
                <strong className="font-semibold text-white">25%</strong>.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <MagneticButton>
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-[14.5px] font-semibold text-navy-950 transition-all hover:bg-cyan-soft shadow-[0_14px_34px_rgba(4,13,26,0.35)]"
                  >
                    Explore Our Solutions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link
                    href="/contact?type=demo"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-[#06090e]/40 px-6 py-3.5 text-[14.5px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15"
                  >
                    Book a Demo
                  </Link>
                </MagneticButton>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-slate-300">
                <a
                  href={SITE_CONFIG.brochurePath}
                  download="BSM-Brochure.pdf"
                  className="inline-flex items-center gap-1.5 font-medium text-white hover:text-cyan-soft transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download our brochure
                </a>
                <span className="hidden sm:inline text-white/30">|</span>
                <span className="font-mono text-[11.5px] tracking-wide text-slate-300">
                  BACnet · LoRaWAN · LoWPAN · REST API
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll Cue at Bottom Center */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex flex-col items-center gap-2 text-center"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-slate-200/90">
            Scroll to inspect cutaway building
          </span>
          <ChevronDown className="h-4 w-4 text-cyan-soft animate-bounce" />
        </motion.div>

        {/* LAYER 4A: Subtle Stage Header Once Cutaway Opens */}
        <motion.div
          style={{ opacity: overlayOpacity, y: stageBadgeY }}
          className="pointer-events-none absolute inset-x-0 top-22 z-20 flex justify-center px-5"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-[#06090e]/75 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-cyan-soft shadow-[0_0_10px_#22d3ee]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-200">
              Smart Building Cutaway · Hover glowing floor nodes
            </span>
          </div>
        </motion.div>

        {/* LAYER 4B: Verified Company Stats / Specs Flanking Left & Right (Desktop) */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden lg:flex items-center">
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-8 xl:px-12">
            {/* Left Specs Column */}
            <motion.div
              style={{ opacity: statsOpacity, x: statsLeftX }}
              className="w-[248px] xl:w-[270px] space-y-4"
            >
              {leftStats.map((stat, idx) => (
                <div
                  key={stat.id}
                  style={{ borderLeftColor: LEFT_ACCENTS[idx] }}
                  className="border-l-2 bg-[#06090e]/65 pl-4 pr-3 py-3 backdrop-blur-md rounded-r-xl"
                >
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: LEFT_ACCENTS[idx] }}
                  >
                    SPEC 0{idx + 1}
                  </p>
                  <p className="mt-1 font-avenue text-[34px] font-semibold tracking-tight text-white tabular-nums leading-none">
                    {stat.prefix ?? ""}
                    {stat.value.toLocaleString("en-GB")}
                    {stat.suffix}
                  </p>
                  <p className="mt-1.5 text-[12.5px] font-semibold leading-snug text-slate-100">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                    {stat.sublabel}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Right Specs Column */}
            <motion.div
              style={{ opacity: statsOpacity, x: statsRightX }}
              className="w-[248px] xl:w-[270px] space-y-4 text-right"
            >
              {rightStats.map((stat, idx) => (
                <div
                  key={stat.id}
                  style={{ borderRightColor: RIGHT_ACCENTS[idx] }}
                  className="border-r-2 bg-[#06090e]/65 pr-4 pl-3 py-3 backdrop-blur-md rounded-l-xl"
                >
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.18em]"
                    style={{ color: RIGHT_ACCENTS[idx] }}
                  >
                    SPEC 0{idx + 4}
                  </p>
                  <p className="mt-1 font-avenue text-[34px] font-semibold tracking-tight text-white tabular-nums leading-none">
                    {stat.prefix ?? ""}
                    {stat.value.toLocaleString("en-GB")}
                    {stat.suffix}
                  </p>
                  <p className="mt-1.5 text-[12.5px] font-semibold leading-snug text-slate-100">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-slate-400">
                    {stat.sublabel}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Mobile / Tablet Bottom Stats Grid */}
        <motion.div
          style={{ opacity: statsOpacity, y: statsBottomY }}
          className="absolute inset-x-0 bottom-5 z-20 px-4 lg:hidden"
        >
          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-2 sm:grid-cols-3">
            {COMPANY_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                style={{
                  borderLeftColor: [...LEFT_ACCENTS, ...RIGHT_ACCENTS][idx],
                }}
                className="rounded-r-lg border-l-2 bg-[#06090e]/82 px-3 py-2 backdrop-blur-md"
              >
                <p className="font-avenue text-xl font-semibold text-white tabular-nums leading-tight">
                  {stat.prefix ?? ""}
                  {stat.value.toLocaleString("en-GB")}
                  {stat.suffix}
                </p>
                <p className="mt-0.5 text-[10.5px] leading-tight text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Color-Coded System Legend (Desktop) */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-5 z-20 hidden lg:flex justify-center px-5"
        >
          <div className="flex items-center gap-4 rounded-full border border-white/10 bg-[#06090e]/75 px-5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300 backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FBBF24]" />
              Lighting
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#C084FC]" />
              Occupancy
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" />
              HVAC &amp; Water
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#34D399]" />
              Energy &amp; Carbon
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F97316]" />
              Safety Core
            </span>
          </div>
        </motion.div>

        {/* Subtle Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX: barScaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[2px] origin-left bg-gradient-to-r from-[#F97316] via-[#22D3EE] to-[#34D399]"
        />
      </div>
    </section>
  );
}
