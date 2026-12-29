"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Leaf,
  Wind,
  Zap,
  ShieldCheck,
  Wifi,
} from "lucide-react";

const NODES = [
  { id: "hvac", label: "HVAC Plant", value: "Optimal", x: 300, y: 120, color: "#06B6D4" },
  { id: "iaq", label: "Air Quality", value: "418 ppm", x: 392, y: 198, color: "#0066FF" },
  { id: "energy", label: "Smart Metering", value: "Sub-Metered", x: 248, y: 244, color: "#22D3EE" },
  { id: "lighting", label: "Lighting & Shading", value: "Daylight Sync", x: 344, y: 312, color: "#0066FF" },
  { id: "security", label: "Access & Safety", value: "Encrypted", x: 222, y: 356, color: "#06B6D4" },
];

export function HeroSmartBuilding() {
  const [activeNode, setActiveNode] = useState<string>("hvac");
  const prefersReduced = useReducedMotion();

  const current = NODES.find((n) => n.id === activeNode) ?? NODES[0];

  return (
    <div className="relative mx-auto w-full max-w-[600px] lg:max-w-none">
      {/* Main Architectural Visual Frame — subtle dark contrast anchor in the white hero */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-navy-950 shadow-[0_32px_90px_rgba(7,21,39,0.18)]"
      >
        {/* Subtle blueprint grid + ambient radial lighting */}
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" />
        <div className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full bg-electric/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-cyan-accent/20 blur-3xl" />

        {/* Top Chrome Status Bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2 w-2 rounded-full bg-cyan-soft shadow-[0_0_10px_#22d3ee]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-300">
              Bubll Smart Matrix · Digital Twin
            </span>
          </div>
          <span className="rounded-full border border-cyan-soft/30 bg-cyan-soft/10 px-2.5 py-0.5 text-[10.5px] font-medium text-cyan-soft">
            Demo Preview
          </span>
        </div>

        {/* Interactive Isometric Architectural Building SVG */}
        <div className="relative z-10 px-4 pt-3 pb-4 sm:px-6">
          <svg
            viewBox="0 0 600 460"
            className="h-auto w-full"
            role="img"
            aria-label="Interactive smart building architecture visualisation with connected IoT sensors"
          >
            <defs>
              <linearGradient id="towerLeft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#173862" />
                <stop offset="100%" stopColor="#091B33" />
              </linearGradient>
              <linearGradient id="towerRight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0E2747" />
                <stop offset="100%" stopColor="#061224" />
              </linearGradient>
              <linearGradient id="towerRoof" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#26548F" />
                <stop offset="100%" stopColor="#112C50" />
              </linearGradient>
              <linearGradient id="wingLeft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#143257" />
                <stop offset="100%" stopColor="#071527" />
              </linearGradient>
              <linearGradient id="wingRight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0C213D" />
                <stop offset="100%" stopColor="#050F1E" />
              </linearGradient>
              <linearGradient id="beamCyan" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#0066FF" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#0066FF" stopOpacity="0.1" />
              </linearGradient>
              <linearGradient id="groundGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0066FF" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0066FF" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Ground Isometric Grid Plane */}
            <g opacity="0.55">
              <polygon
                points="300,340 530,415 300,455 70,415"
                fill="url(#groundGlow)"
                stroke="rgba(34,211,238,0.18)"
                strokeWidth="1"
              />
              <line x1="128" y1="395" x2="472" y2="395" stroke="rgba(255,255,255,0.06)" />
              <line x1="185" y1="372" x2="415" y2="372" stroke="rgba(255,255,255,0.06)" />
              <line x1="300" y1="340" x2="300" y2="455" stroke="rgba(34,211,238,0.14)" strokeDasharray="3 5" />
            </g>

            {/* Back-left annex building */}
            <motion.g
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
            >
              <polygon points="150,248 218,220 218,382 150,362" fill="url(#wingLeft)" stroke="rgba(148,163,184,0.22)" />
              <polygon points="218,220 278,246 278,402 218,382" fill="url(#wingRight)" stroke="rgba(148,163,184,0.18)" />
              <polygon points="150,248 218,220 278,246 210,274" fill="#1B4272" stroke="rgba(34,211,238,0.25)" />
              {/* Annex windows */}
              {[0, 1, 2, 3, 4].map((row) => (
                <g key={`al-${row}`}>
                  <line
                    x1="162"
                    y1={266 + row * 19}
                    x2="206"
                    y2={248 + row * 19}
                    stroke={row % 2 === 0 ? "rgba(34,211,238,0.45)" : "rgba(148,163,184,0.2)"}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </motion.g>

            {/* Back-right annex building */}
            <motion.g
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
            >
              <polygon points="348,195 408,172 408,392 348,412" fill="url(#wingLeft)" stroke="rgba(148,163,184,0.2)" />
              <polygon points="408,172 466,198 466,374 408,392" fill="url(#wingRight)" stroke="rgba(148,163,184,0.18)" />
              <polygon points="348,195 408,172 466,198 406,222" fill="#183C68" stroke="rgba(34,211,238,0.22)" />
              {[0, 1, 2, 3, 4, 5, 6].map((row) => (
                <g key={`ar-${row}`}>
                  <line
                    x1="418"
                    y1={206 + row * 22}
                    x2="454"
                    y2={222 + row * 22}
                    stroke={row === 1 || row === 4 ? "rgba(0,102,255,0.65)" : "rgba(34,211,238,0.25)"}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </g>
              ))}
            </motion.g>

            {/* Main Hero Tower */}
            <motion.g
              initial={prefersReduced ? false : { opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Left Face */}
              <polygon
                points="210,122 300,82 300,418 210,384"
                fill="url(#towerLeft)"
                stroke="rgba(34,211,238,0.32)"
                strokeWidth="1.2"
              />
              {/* Right Face */}
              <polygon
                points="300,82 388,120 388,384 300,418"
                fill="url(#towerRight)"
                stroke="rgba(34,211,238,0.24)"
                strokeWidth="1.2"
              />
              {/* Roof Crown */}
              <polygon
                points="210,122 300,82 388,120 298,162"
                fill="url(#towerRoof)"
                stroke="rgba(34,211,238,0.5)"
                strokeWidth="1.2"
              />
              {/* Rooftop HVAC/Energy Module */}
              <polygon points="266,112 300,97 336,113 302,129" fill="#0F2A4E" stroke="rgba(34,211,238,0.55)" strokeWidth="1" />
              <line x1="300" y1="82" x2="300" y2="418" stroke="rgba(34,211,238,0.4)" strokeWidth="1.1" />

              {/* Left Glass Facade Floor Bands */}
              {Array.from({ length: 11 }).map((_, i) => {
                const y1 = 148 + i * 21;
                const y2 = 114 + i * 21;
                const isActive = i === 1 || i === 4 || i === 7 || i === 9;
                return (
                  <line
                    key={`fl-${i}`}
                    x1="222"
                    y1={y1}
                    x2="289"
                    y2={y2 + 34}
                    stroke={isActive ? "rgba(34,211,238,0.72)" : "rgba(148,163,184,0.2)"}
                    strokeWidth={isActive ? "3" : "1.8"}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Vertical Curtain Wall Mullions Left */}
              {[0.25, 0.5, 0.75].map((t, i) => (
                <line
                  key={`ml-${i}`}
                  x1={210 + 90 * t}
                  y1={122 - 40 * t}
                  x2={210 + 90 * t}
                  y2={384 + 34 * t}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="1"
                />
              ))}

              {/* Right Glass Facade Floor Bands */}
              {Array.from({ length: 11 }).map((_, i) => {
                const y1 = 148 + i * 21;
                const y2 = 180 + i * 21;
                const isActive = i === 2 || i === 5 || i === 8;
                return (
                  <line
                    key={`fr-${i}`}
                    x1="312"
                    y1={y1}
                    x2="376"
                    y2={y2}
                    stroke={isActive ? "rgba(0,102,255,0.85)" : "rgba(148,163,184,0.18)"}
                    strokeWidth={isActive ? "3" : "1.8"}
                    strokeLinecap="round"
                  />
                );
              })}
            </motion.g>

            {/* Animated Signal Arcs radiating to edge telemetry points */}
            <g fill="none">
              <path
                d="M 300 120 Q 175 62 72 132"
                stroke="rgba(34,211,238,0.5)"
                strokeWidth="1.4"
                strokeDasharray="5 7"
                className="animate-dash-flow"
              />
              <path
                d="M 392 198 Q 486 168 532 118"
                stroke="rgba(0,102,255,0.65)"
                strokeWidth="1.4"
                strokeDasharray="5 7"
                className="animate-dash-flow"
              />
              <path
                d="M 248 244 Q 145 256 64 294"
                stroke="rgba(34,211,238,0.45)"
                strokeWidth="1.4"
                strokeDasharray="5 7"
                className="animate-dash-flow"
              />
              <path
                d="M 344 312 Q 465 322 534 282"
                stroke="rgba(6,182,212,0.5)"
                strokeWidth="1.4"
                strokeDasharray="5 7"
                className="animate-dash-flow"
              />
            </g>

            {/* Edge Terminal Badges on SVG */}
            <g className="font-mono text-[9.5px]" fill="#94A3B8">
              <circle cx="72" cy="132" r="4" fill="#22D3EE" />
              <text x="58" y="118">BEMS</text>
              <circle cx="532" cy="118" r="4" fill="#0066FF" />
              <text x="500" y="104">REST API</text>
              <circle cx="64" cy="294" r="4" fill="#22D3EE" />
              <text x="44" y="280">LoRa IoT</text>
              <circle cx="534" cy="282" r="4" fill="#06B6D4" />
              <text x="504" y="268">CAFM</text>
            </g>

            {/* Interactive Sensor Nodes */}
            {NODES.map((node) => {
              const selected = node.id === activeNode;
              return (
                <g
                  key={node.id}
                  onMouseEnter={() => setActiveNode(node.id)}
                  onClick={() => setActiveNode(node.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${node.label}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveNode(node.id);
                    }
                  }}
                >
                  {/* Pulse Ring */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={selected ? 16 : 11}
                    fill={node.color}
                    fillOpacity={selected ? 0.25 : 0.14}
                    className={prefersReduced ? "" : "animate-sensor-pulse"}
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                  {/* Outer stroke */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={selected ? 9 : 6.5}
                    fill="#040D1A"
                    stroke={selected ? "#22D3EE" : node.color}
                    strokeWidth={selected ? 2.5 : 2}
                  />
                  {/* Inner core */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={selected ? 3.8 : 2.6}
                    fill={selected ? "#FFFFFF" : node.color}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom Telemetry Dock inside the Frame */}
        <div className="relative z-10 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-navy-900/80 backdrop-blur-sm">
          <div className="px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Zap className="h-3.5 w-3.5 text-cyan-soft" />
              Active Node
            </div>
            <div className="mt-1 truncate font-display text-[13.5px] font-semibold text-white">
              {current.label}
            </div>
          </div>
          <div className="px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Activity className="h-3.5 w-3.5 text-cyan-soft" />
              Status
            </div>
            <div className="mt-1 truncate font-display text-[13.5px] font-semibold text-cyan-soft">
              {current.value}
            </div>
          </div>
          <div className="px-4 py-3.5 sm:px-5">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-soft" />
              Protocol
            </div>
            <div className="mt-1 truncate font-display text-[13.5px] font-semibold text-white">
              Open / Encrypted
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating crisp white KPI card (top-left) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, x: -20, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-[0_18px_45px_rgba(7,21,39,0.12)] backdrop-blur-md absolute -left-6 top-16 z-20"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric/10 text-electric">
          <Leaf className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-medium text-slate-500">Avg. Energy Reduction</p>
          <p className="font-display text-[18px] font-bold leading-tight text-navy-900">
            25% <span className="text-[12px] font-medium text-slate-500">reported</span>
          </p>
        </div>
      </motion.div>

      {/* Floating crisp white sensor card (bottom-right) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, x: 20, y: -12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.75, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:flex items-center gap-3 rounded-xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-[0_18px_45px_rgba(7,21,39,0.12)] backdrop-blur-md absolute -right-4 bottom-20 z-20"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-accent/10 text-cyan-700">
          <Wind className="h-5 w-5" />
        </div>
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
            <Wifi className="h-3 w-3 text-electric" />
            Connected Portfolio
          </p>
          <p className="font-display text-[16px] font-bold leading-tight text-navy-900">
            300+ Buildings
          </p>
        </div>
      </motion.div>
    </div>
  );
}
