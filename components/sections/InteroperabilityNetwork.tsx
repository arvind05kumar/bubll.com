"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Radio,
  Wind,
  Sun,
  ShieldCheck,
  Zap,
  Cpu,
  Webhook,
  Cloud,
  LayoutDashboard,
  ArrowRight,
  Lock,
  Activity,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type NodeLayer = "field" | "edge" | "cloud" | "platform";

interface NetworkNode {
  id: string;
  label: string;
  shortLabel: string;
  sub: string;
  layer: NodeLayer;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  protocol: string;
  flowDirection: string;
  description: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const NETWORK_NODES: NetworkNode[] = [
  // Stage 1: Field Building Systems (x center = 95)
  {
    id: "sensors",
    label: "Building Sensors",
    shortLabel: "Sensors",
    sub: "LoRa / LoWPAN",
    layer: "field",
    x: 16,
    y: 26,
    w: 158,
    h: 56,
    color: "#2DD4BF",
    protocol: "LoRaWAN · LoWPAN · MQTT",
    flowDirection: "Telemetry → Gateways",
    description:
      "Battery-powered wireless sensors measuring CO₂, temperature, humidity, occupancy, VOCs and leaks — deployed rapidly without disrupting existing site panels.",
    highlights: ["Pull-tab wireless onboarding", "Exposed natively as BACnet objects", "Encrypted field telemetry"],
    icon: Radio,
  },
  {
    id: "hvac",
    label: "HVAC Systems",
    shortLabel: "HVAC",
    sub: "BACnet / Modbus",
    layer: "field",
    x: 16,
    y: 102,
    w: 158,
    h: 56,
    color: "#38BDF8",
    protocol: "BACnet/IP · Modbus · Open Protocol",
    flowDirection: "Bi-directional Control",
    description:
      "AHUs, chillers, boilers and FCUs connected seamlessly for live diagnostics, automated plant performance testing and demand-led setpoint optimisation.",
    highlights: ["Automated fault detection rules", "Legacy BEMS interoperability", "Optimal start/stop modulation"],
    icon: Wind,
  },
  {
    id: "lighting",
    label: "Lighting",
    shortLabel: "Lighting",
    sub: "DALI / KNX",
    layer: "field",
    x: 16,
    y: 178,
    w: 158,
    h: 56,
    color: "#FBBF24",
    protocol: "DALI · KNX · REST API",
    flowDirection: "Schedule & Dimming Sync",
    description:
      "Intelligent luminaire groups, daylight harvesting sensors and automated shading unified inside operator dashboards and Bubll Command occupant controls.",
    highlights: ["Occupancy-linked dimming", "Zone scene scheduling", "Out-of-hours waste prevention"],
    icon: Sun,
  },
  {
    id: "security",
    label: "Security",
    shortLabel: "Security",
    sub: "Access / IP Cam",
    layer: "field",
    x: 16,
    y: 254,
    w: 158,
    h: 56,
    color: "#60A5FA",
    protocol: "ONVIF · Secure IP · REST API",
    flowDirection: "Events & Credentials",
    description:
      "Access control panels, door events, IP camera health and mobile digital wallet credentials brought under centralised, cyber-secure operational oversight.",
    highlights: ["Digital access integration", "Live panel health monitoring", "Structured audit event logs"],
    icon: ShieldCheck,
  },
  {
    id: "meters",
    label: "Energy Meters",
    shortLabel: "Energy Meters",
    sub: "M-Bus / AMR",
    layer: "field",
    x: 16,
    y: 330,
    w: 158,
    h: 56,
    color: "#0066FF",
    protocol: "M-Bus · Modbus · Pulse",
    flowDirection: "Interval Reads → Cloud",
    description:
      "Main fiscal and sub-meter utility feeds providing automated meter reading (AMR) across electricity, thermal, gas and water networks for EIS analytics.",
    highlights: ["Real-time load disaggregation", "Night-time baseload anomaly alerts", "Carbon intensity tracking"],
    icon: Zap,
  },

  // Stage 2: Edge Gateways & APIs (x center = 310)
  {
    id: "gateways",
    label: "IoT Gateways",
    shortLabel: "IoT Gateways",
    sub: "Edge Compute",
    layer: "edge",
    x: 238,
    y: 106,
    w: 152,
    h: 72,
    color: "#22D3EE",
    protocol: "TLS 1.3 · BACnet · LoRaWAN",
    flowDirection: "Field ↔ Secure Cloud",
    description:
      "Compact edge devices normalise disparate manufacturer protocols at the building perimeter, buffering data reliably and encrypting every outbound payload.",
    highlights: ["Manufacturer-agnostic adapter", "Low-footprint retrofit install", "Local edge rule resilience"],
    icon: Cpu,
  },
  {
    id: "apis",
    label: "APIs",
    shortLabel: "REST APIs",
    sub: "Two-Way Sync",
    layer: "edge",
    x: 238,
    y: 234,
    w: 152,
    h: 72,
    color: "#38BDF8",
    protocol: "REST API · Webhooks · JSON",
    flowDirection: "3rd-Party ↔ Platform",
    description:
      "Sentinll's native self-serve REST API engine integrates CAFM, room booking, weather feeds, occupancy apps and enterprise BI tools with compressed lead times.",
    highlights: ["Self-serve connector builder", "Automated CAFM job ticketing", "Two-way operational actions"],
    icon: Webhook,
  },

  // Stage 3: Cloud Infrastructure (x center = 505)
  {
    id: "cloud",
    label: "Cloud Infrastructure",
    shortLabel: "Cloud Infra",
    sub: "DataLake & Rules",
    layer: "cloud",
    x: 448,
    y: 162,
    w: 138,
    h: 88,
    color: "#0066FF",
    protocol: "Encrypted Cloud · Power BI",
    flowDirection: "Ingestion → Analytics",
    description:
      "Scalable, cyber-secure cloud architecture storing normalised time-series telemetry, executing automated FDD rules and streaming exports to enterprise DataLakes.",
    highlights: ["Multi-site portfolio scaling", "Role-based access controls", "Continuous automated testing"],
    icon: Cloud,
  },

  // Stage 4: Central Analytics Platform (x center = 695)
  {
    id: "platform",
    label: "Central Analytics Platform",
    shortLabel: "Bubll Platform",
    sub: "BSM · Sentinll · Command",
    layer: "platform",
    x: 632,
    y: 138,
    w: 152,
    h: 136,
    color: "#22D3EE",
    protocol: "Unified Web & Mobile Suite",
    flowDirection: "Insights & Actions",
    description:
      "The single pane of glass uniting Bubll Smart Matrix (EIS & FDD), Sentinll (Virtual Engineering & ACIM) and Bubll Command (mobile occupant & engineer controls).",
    highlights: ["Portfolio-wide benchmarking", "Demand-led maintenance workflows", "Live sustainability reporting"],
    icon: LayoutDashboard,
  },
];

interface NetworkEdge {
  id: string;
  from: string;
  to: string;
  path: string;
  color: string;
  dur: string;
}

const NETWORK_EDGES: NetworkEdge[] = [
  // Field -> IoT Gateways
  { id: "e-s-g", from: "sensors", to: "gateways", path: "M 174 54 C 208 54, 204 128, 238 128", color: "#2DD4BF", dur: "2.4s" },
  { id: "e-h-g", from: "hvac", to: "gateways", path: "M 174 130 C 204 130, 208 140, 238 140", color: "#38BDF8", dur: "2.2s" },
  { id: "e-l-g", from: "lighting", to: "gateways", path: "M 174 206 C 210 206, 204 156, 238 156", color: "#FBBF24", dur: "2.8s" },
  // Field -> APIs
  { id: "e-l-a", from: "lighting", to: "apis", path: "M 174 206 C 208 206, 206 254, 238 254", color: "#FBBF24", dur: "2.9s" },
  { id: "e-sec-a", from: "security", to: "apis", path: "M 174 282 C 206 282, 206 270, 238 270", color: "#60A5FA", dur: "2.5s" },
  { id: "e-m-a", from: "meters", to: "apis", path: "M 174 358 C 212 358, 206 286, 238 286", color: "#0066FF", dur: "2.3s" },
  // Meters direct to Gateway as well (M-Bus/Modbus)
  { id: "e-m-g", from: "meters", to: "gateways", path: "M 174 358 C 228 358, 198 168, 238 168", color: "#0066FF", dur: "3.4s" },
  // Edge -> Cloud
  { id: "e-g-c", from: "gateways", to: "cloud", path: "M 390 142 C 420 142, 418 190, 448 190", color: "#22D3EE", dur: "2.0s" },
  { id: "e-a-c", from: "apis", to: "cloud", path: "M 390 270 C 420 270, 418 222, 448 222", color: "#38BDF8", dur: "2.1s" },
  // Cloud -> Central Analytics Platform
  { id: "e-c-p1", from: "cloud", to: "platform", path: "M 586 190 C 610 190, 610 176, 632 176", color: "#22D3EE", dur: "1.9s" },
  { id: "e-c-p2", from: "cloud", to: "platform", path: "M 586 206 C 608 206, 608 206, 632 206", color: "#0066FF", dur: "1.6s" },
  { id: "e-c-p3", from: "cloud", to: "platform", path: "M 586 222 C 610 222, 610 236, 632 236", color: "#2DD4BF", dur: "2.2s" },
];

const LAYER_FILTERS: { id: "all" | NodeLayer; label: string }[] = [
  { id: "all", label: "All Flows" },
  { id: "field", label: "Field Systems" },
  { id: "edge", label: "Edge & APIs" },
  { id: "cloud", label: "Cloud Infra" },
  { id: "platform", label: "Central Platform" },
];

export function InteroperabilityNetwork() {
  const [selectedId, setSelectedId] = useState<string>("platform");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [layerFilter, setLayerFilter] = useState<"all" | NodeLayer>("all");
  const prefersReduced = useReducedMotion();

  const focusId = hoveredId ?? selectedId;
  const activeNode =
    NETWORK_NODES.find((n) => n.id === selectedId) ?? NETWORK_NODES[NETWORK_NODES.length - 1];
  const ActiveIcon = activeNode.icon;

  const isEdgeHighlighted = (edge: NetworkEdge) => {
    if (layerFilter !== "all") {
      const fromNode = NETWORK_NODES.find((n) => n.id === edge.from);
      const toNode = NETWORK_NODES.find((n) => n.id === edge.to);
      return fromNode?.layer === layerFilter || toNode?.layer === layerFilter;
    }
    return edge.from === focusId || edge.to === focusId;
  };

  const isNodeDimmed = (node: NetworkNode) => {
    if (layerFilter !== "all") {
      return node.layer !== layerFilter;
    }
    if (node.id === focusId) return false;
    const connected = NETWORK_EDGES.some(
      (e) =>
        (e.from === focusId && e.to === node.id) ||
        (e.to === focusId && e.from === node.id)
    );
    return !connected;
  };

  return (
    <section className="relative overflow-hidden bg-navy-950 py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-electric/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em] text-cyan-soft">
              Connected IoT Ecosystem
            </p>
            <h2 className="mt-3 font-avenue text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
              Real-Time Information Flow From{" "}
              <em className="font-editorial italic font-normal text-cyan-soft">
                Sensor to Portfolio.
              </em>
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-300">
              Select any node below to trace how open-protocol building systems,
              encrypted IoT gateways, native REST APIs and cloud infrastructure
              converge inside the Bubll platform.
            </p>
          </div>

          {/* Layer Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] p-1">
            {LAYER_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setLayerFilter(f.id)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-[11.5px] font-semibold transition-all cursor-pointer",
                  layerFilter === f.id
                    ? "bg-electric text-white shadow-sm"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Network Stage + Node Details Panel */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Interactive SVG Network Diagram */}
          <div className="lg:col-span-8 relative overflow-hidden rounded-2xl border border-white/10 bg-navy-900/75 p-4 sm:p-5 backdrop-blur-sm">
            {/* Stage Labels */}
            <div className="mb-3 grid grid-cols-4 gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
              <span>01 · Field Systems</span>
              <span className="text-center">02 · Gateways &amp; APIs</span>
              <span className="text-center">03 · Cloud Infra</span>
              <span className="text-right text-cyan-soft">04 · Platform</span>
            </div>

            <div className="overflow-x-auto">
              <svg
                viewBox="0 0 800 412"
                className="min-w-[640px] h-auto w-full"
                role="img"
                aria-label="Interactive animated IoT network diagram connecting building sensors, HVAC, lighting, security, energy meters, IoT gateways, APIs, cloud infrastructure, and the central analytics platform"
              >
                <defs>
                  <filter id="nodeGlow" x="-30%" y="-30%" width="160%" height="160%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="platformGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0C2A52" />
                    <stop offset="100%" stopColor="#041122" />
                  </linearGradient>
                  <linearGradient id="platformStroke" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#0066FF" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>

                {/* Animated SVG Paths + Moving Connection Particles */}
                {NETWORK_EDGES.map((edge) => {
                  const highlighted = isEdgeHighlighted(edge);
                  return (
                    <g key={edge.id}>
                      {/* Base subtle conduit */}
                      <path
                        id={edge.id}
                        d={edge.path}
                        fill="none"
                        stroke={highlighted ? edge.color : "rgba(148,163,184,0.22)"}
                        strokeWidth={highlighted ? 2.4 : 1.3}
                        strokeOpacity={highlighted ? 0.92 : 0.45}
                        strokeDasharray={highlighted ? "6 6" : "0"}
                        className={highlighted && !prefersReduced ? "animate-dash-flow" : ""}
                      />
                      {/* Moving glowing data particle */}
                      {!prefersReduced && (
                        <circle
                          r={highlighted ? 4.2 : 2.6}
                          fill={highlighted ? "#FFFFFF" : edge.color}
                          filter={highlighted ? "url(#nodeGlow)" : undefined}
                          opacity={highlighted ? 1 : 0.5}
                        >
                          <animateMotion
                            dur={highlighted ? edge.dur : "4.2s"}
                            repeatCount="indefinite"
                          >
                            <mpath href={`#${edge.id}`} />
                          </animateMotion>
                        </circle>
                      )}
                    </g>
                  );
                })}

                {/* Interactive Selectable Nodes */}
                {NETWORK_NODES.map((node) => {
                  const isSelected = node.id === selectedId;
                  const isHovered = node.id === hoveredId;
                  const dimmed = isNodeDimmed(node);
                  const isPlatform = node.id === "platform";

                  return (
                    <g
                      key={node.id}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => setSelectedId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${node.label} node`}
                      className="cursor-pointer outline-none"
                      style={{
                        opacity: dimmed ? 0.42 : 1,
                        transition: "opacity 220ms ease",
                      }}
                    >
                      {/* Outer glow halo on active/hovered */}
                      {(isSelected || isHovered) && (
                        <rect
                          x={node.x - 4}
                          y={node.y - 4}
                          width={node.w + 8}
                          height={node.h + 8}
                          rx={isPlatform ? 18 : 13}
                          fill="none"
                          stroke={node.color}
                          strokeWidth="1.5"
                          opacity="0.7"
                          filter="url(#nodeGlow)"
                        />
                      )}

                      <rect
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={node.h}
                        rx={isPlatform ? 14 : 10}
                        fill={isPlatform ? "url(#platformGrad)" : "#071527"}
                        stroke={
                          isSelected || isHovered
                            ? node.color
                            : isPlatform
                            ? "url(#platformStroke)"
                            : "rgba(255,255,255,0.16)"
                        }
                        strokeWidth={isSelected || isHovered || isPlatform ? 2 : 1.1}
                      />

                      {/* Glowing Status Dot */}
                      <circle
                        cx={isPlatform ? node.x + node.w / 2 : node.x + 18}
                        cy={isPlatform ? node.y + 24 : node.y + node.h / 2}
                        r={isPlatform ? 6 : 4.5}
                        fill={node.color}
                        filter="url(#nodeGlow)"
                      />

                      {isPlatform ? (
                        <>
                          <text
                            x={node.x + node.w / 2}
                            y={node.y + 52}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            className="font-display text-[14px] font-bold tracking-tight"
                          >
                            BUBLL
                          </text>
                          <text
                            x={node.x + node.w / 2}
                            y={node.y + 70}
                            textAnchor="middle"
                            fill="#22D3EE"
                            className="font-mono text-[9.5px] font-semibold tracking-widest"
                          >
                            CORE PLATFORM
                          </text>
                          <line
                            x1={node.x + 22}
                            y1={node.y + 84}
                            x2={node.x + node.w - 22}
                            y2={node.y + 84}
                            stroke="rgba(255,255,255,0.14)"
                          />
                          <text
                            x={node.x + node.w / 2}
                            y={node.y + 102}
                            textAnchor="middle"
                            fill="#E2E8F0"
                            className="font-sans text-[10px] font-medium"
                          >
                            BSM · Sentinll
                          </text>
                          <text
                            x={node.x + node.w / 2}
                            y={node.y + 118}
                            textAnchor="middle"
                            fill="#94A3B8"
                            className="font-sans text-[10px]"
                          >
                            Command · IBOS
                          </text>
                        </>
                      ) : (
                        <>
                          <text
                            x={node.x + 32}
                            y={node.y + node.h / 2 - 4}
                            fill="#FFFFFF"
                            className="font-display text-[12.5px] font-semibold"
                          >
                            {node.shortLabel}
                          </text>
                          <text
                            x={node.x + 32}
                            y={node.y + node.h / 2 + 12}
                            fill="#94A3B8"
                            className="font-mono text-[9.5px]"
                          >
                            {node.sub}
                          </text>
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Protocol Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5 text-[11.5px] text-slate-300">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-cyan-soft" />
                  End-to-End Encrypted
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Activity className="h-3.5 w-3.5 text-cyan-soft" />
                  Manufacturer Agnostic
                </span>
              </div>
              <span className="font-mono text-[10.5px] text-slate-400">
                Click or hover any node to inspect
              </span>
            </div>
          </div>

          {/* Right Explanatory Detail Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-6 backdrop-blur-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNode.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-navy-950 shadow-md"
                      style={{ backgroundColor: activeNode.color }}
                    >
                      <ActiveIcon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cyan-soft">
                      {activeNode.layer} Layer
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-white">
                    {activeNode.label}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-cyan-soft">
                    {activeNode.protocol}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-slate-300">
                    {activeNode.description}
                  </p>

                  <div className="mt-5 rounded-xl border border-white/10 bg-navy-950/60 p-3.5">
                    <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                      Information Flow
                    </p>
                    <p className="mt-1 text-[13px] font-semibold text-white">
                      {activeNode.flowDirection}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {activeNode.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13px] text-slate-200"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: activeNode.color }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <Link
                    href="/solutions"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-cyan-soft hover:text-white transition-colors"
                  >
                    Explore IoT Integration &amp; APIs
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile / Keyboard Quick Node Chips */}
        <div className="mt-5 flex flex-wrap gap-2">
          {NETWORK_NODES.map((node) => {
            const active = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-semibold transition-all cursor-pointer",
                  active
                    ? "border-cyan-soft bg-white text-navy-950"
                    : "border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/35"
                )}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: node.color }}
                />
                {node.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
