"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wind,
  Thermometer,
  Sun,
  Flame,
  ShieldCheck,
  Droplets,
  Leaf,
  Zap,
  CloudSun,
  Wrench,
  Cpu,
  Check,
  Radio,
  Activity,
  Box,
} from "lucide-react";
import {
  CONNECTED_SYSTEMS,
  type ConnectedSystem,
} from "@/lib/constants/site-data";
import {
  BUILDING_3D_SYSTEMS,
  mapDisciplineTo3DSystem,
  type BuildingSystemKey,
} from "@/components/visuals/SmartBuilding3DModel";
import { cn } from "@/lib/utils";

const SmartBuilding3DModel = dynamic(
  () =>
    import("@/components/visuals/SmartBuilding3DModel").then(
      (mod) => mod.SmartBuilding3DModel
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[510px] w-full flex-col items-center justify-center rounded-2xl border border-navy-800 bg-navy-950 text-slate-300">
        <Box className="h-8 w-8 text-cyan-soft animate-pulse" />
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em]">
          Initialising 3D Building Model…
        </p>
      </div>
    ),
  }
);

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Wind,
  Thermometer,
  Sun,
  Flame,
  ShieldCheck,
  Droplets,
  Leaf,
  Zap,
  CloudSun,
  Wrench,
  Cpu,
};

// Illustrative telemetry snapshots per core subsystem (explicitly labelled as demo data)
const DEMO_METRICS: Record<
  BuildingSystemKey,
  { label: string; value: string; status: string }[]
> = {
  hvac: [
    { label: "Supply Air Temp", value: "18.4 °C", status: "Nominal" },
    { label: "AHU Efficiency", value: "93%", status: "Optimised" },
    { label: "Active Zones", value: "18 / 18", status: "Balanced" },
  ],
  lighting: [
    { label: "Active Dimming", value: "68%", status: "Daylight Sync" },
    { label: "Occupied Floors", value: "4 / 5", status: "Auto Schedule" },
    { label: "Estimated Load", value: "14.2 kW", status: "Demo Value" },
  ],
  environment: [
    { label: "CO₂ Average", value: "452 ppm", status: "Healthy" },
    { label: "Avg. Temperature", value: "21.3 °C", status: "In Band" },
    { label: "Rel. Humidity", value: "46%", status: "Comfort" },
  ],
  security: [
    { label: "Access Points", value: "24 Online", status: "Secured" },
    { label: "Digital Passes", value: "Encrypted", status: "Active" },
    { label: "Perimeter Feeds", value: "Nominal", status: "Monitored" },
  ],
  energy: [
    { label: "Current Draw", value: "248 kW", status: "Demo Value" },
    { label: "Sub-Meters", value: "36 Active", status: "AMR Synced" },
    { label: "Power Factor", value: "0.96", status: "Optimal" },
  ],
  leaks: [
    { label: "Riser Flow Rate", value: "12.4 L/m", status: "Steady" },
    { label: "Leak Sensors", value: "16 Dry", status: "Clear" },
    { label: "Valve State", value: "Ready", status: "Automated" },
  ],
  iot: [
    { label: "Mesh Gateways", value: "4 Online", status: "LoRaWAN" },
    { label: "Connected Nodes", value: "142", status: "Encrypted" },
    { label: "API Latency", value: "120 ms", status: "Demo Value" },
  ],
};

// Map 3D selection back to primary discipline card ID
const PRIMARY_DISCIPLINE_BY_3D: Record<BuildingSystemKey, string> = {
  hvac: "hvac",
  lighting: "lighting",
  environment: "environment",
  security: "security",
  energy: "energy",
  leaks: "leaks",
  iot: "iot",
};

export function ConnectedBuildingExplorer() {
  const [selectedId, setSelectedId] = useState<string>("hvac");
  const selected: ConnectedSystem =
    CONNECTED_SYSTEMS.find((s) => s.id === selectedId) ?? CONNECTED_SYSTEMS[0];
  const active3D: BuildingSystemKey = mapDisciplineTo3DSystem(selected.id);
  const SelectedIcon = ICON_MAP[selected.iconName] ?? Cpu;
  const activeMeta =
    BUILDING_3D_SYSTEMS.find((s) => s.id === active3D) ?? BUILDING_3D_SYSTEMS[0];
  const metrics = DEMO_METRICS[active3D];

  const handleSelect3D = (key: BuildingSystemKey) => {
    setSelectedId(PRIMARY_DISCIPLINE_BY_3D[key]);
  };

  return (
    <div className="space-y-8">
      {/* Main Interactive 3D Stage + Contextual Info Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Interactive 3D Model (Left / Main) */}
        <div className="lg:col-span-8">
          <SmartBuilding3DModel
            activeSystem={active3D}
            onSelectSystem={handleSelect3D}
          />
        </div>

        {/* Right Contextual Information Panel + Core System Switcher */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          {/* Quick 7-System Selector */}
          <div className="rounded-2xl border border-slate-200 bg-surface-subtle p-3.5">
            <p className="mb-2.5 px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              Select Building System
            </p>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:grid-cols-2">
              {BUILDING_3D_SYSTEMS.map((sys) => {
                const isActive = sys.id === active3D;
                return (
                  <button
                    key={sys.id}
                    type="button"
                    onMouseEnter={() => handleSelect3D(sys.id)}
                    onClick={() => handleSelect3D(sys.id)}
                    className={cn(
                      "flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-[12px] font-semibold transition-all cursor-pointer",
                      isActive
                        ? "border-navy-900 bg-navy-900 text-white shadow-sm"
                        : "border-slate-200 bg-white text-navy-900 hover:border-electric/50 hover:bg-slate-50"
                    )}
                  >
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{
                        backgroundColor: sys.color,
                        boxShadow: isActive ? `0 0 8px ${sys.color}` : "none",
                      }}
                    />
                    <span className="truncate">{sys.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contextual Component Detail Card */}
          <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_20px_50px_rgba(7,21,39,0.06)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm"
                      style={{ backgroundColor: activeMeta.color === "#FBBF24" ? "#D97706" : activeMeta.color === "#2DD4BF" ? "#0D9488" : "#0066FF" }}
                    >
                      <SelectedIcon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10.5px] text-slate-600">
                      <Radio className="h-3 w-3 text-electric" />
                      {selected.protocol}
                    </span>
                  </div>

                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-electric">
                    {selected.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-navy-900">
                    {selected.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-slate-600">
                    {selected.description}
                  </p>

                  {/* Illustrative Telemetry Indicators */}
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg border border-slate-200/80 bg-slate-50 p-2.5"
                      >
                        <p className="truncate text-[10px] font-medium text-slate-500">
                          {m.label}
                        </p>
                        <p className="mt-0.5 font-display text-[13px] font-bold text-navy-900 tabular-nums">
                          {m.value}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[9.5px] font-semibold text-electric">
                          <Activity className="h-2.5 w-2.5" />
                          {m.status}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Key Capabilities
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {selected.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-[13px] font-medium text-navy-900"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric">
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        {cap}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-[10.5px] text-slate-400">
                    Illustrative demonstration telemetry · Not live building data
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Extended 11-Discipline Strip */}
      <div className="rounded-2xl border border-slate-200 bg-surface-subtle p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-slate-600">
            All 11 Connected Building Disciplines
          </p>
          <p className="text-[12px] text-slate-500">
            Click any discipline to focus its linked 3D building layer
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {CONNECTED_SYSTEMS.map((sys) => {
            const Icon = ICON_MAP[sys.iconName] ?? Cpu;
            const active = sys.id === selectedId;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => setSelectedId(sys.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer",
                  active
                    ? "border-navy-900 bg-navy-900 text-white shadow-sm"
                    : "border-slate-200 bg-white text-navy-900 hover:border-electric/60 hover:text-electric"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {sys.shortName}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
