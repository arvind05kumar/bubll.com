"use client";

import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  ComposedChart,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Thermometer,
  Droplets,
  Wind,
  Zap,
  Bell,
  Users,
  Leaf,
  Info,
  Gauge,
  Calendar,
} from "lucide-react";
import { cn } from "@/lib/utils";

type TabKey = "energy" | "hvac" | "fdd" | "comfort" | "sustainability";
type RangeKey = "24h" | "7d" | "30d" | "12m";
type FaultFilter = "all" | "warn" | "ok" | "info";

interface EnergyPoint {
  label: string;
  baseline: number;
  optimised: number;
  electricity: number;
  occupancy: number;
  hvacLoad: number;
  cop: number;
  temp: number;
  setpoint: number;
  humidity: number;
  carbonBase: number;
  carbonOpt: number;
}

// Clearly labelled illustrative demonstration datasets scaled per selected date range
const DEMO_DATASETS: Record<RangeKey, { unit: string; elecUnit: string; carbonUnit: string; series: EnergyPoint[]; kpis: { consumption: string; consumptionDelta: string; electricity: string; occupancy: string; co2: string; alerts: string; alertsDelta: string; hvacEff: string } }> = {
  "24h": {
    unit: "kWh",
    elecUnit: "kW",
    carbonUnit: "kgCO₂e",
    kpis: {
      consumption: "4,820 kWh",
      consumptionDelta: "Illustrative · −18% vs ref",
      electricity: "242 kW avg",
      occupancy: "64% peak",
      co2: "456 ppm",
      alerts: "2",
      alertsDelta: "1 priority review",
      hvacEff: "COP 3.8",
    },
    series: [
      { label: "00:00", baseline: 185, optimised: 142, electricity: 132, occupancy: 6, hvacLoad: 24, cop: 3.3, temp: 19.6, setpoint: 19.5, humidity: 48, carbonBase: 41, carbonOpt: 31 },
      { label: "03:00", baseline: 178, optimised: 135, electricity: 126, occupancy: 4, hvacLoad: 22, cop: 3.4, temp: 19.4, setpoint: 19.5, humidity: 49, carbonBase: 39, carbonOpt: 29 },
      { label: "06:00", baseline: 265, optimised: 198, electricity: 194, occupancy: 18, hvacLoad: 54, cop: 3.6, temp: 20.4, setpoint: 21.0, humidity: 47, carbonBase: 58, carbonOpt: 43 },
      { label: "09:00", baseline: 420, optimised: 336, electricity: 318, occupancy: 72, hvacLoad: 78, cop: 3.8, temp: 21.3, setpoint: 21.5, humidity: 45, carbonBase: 92, carbonOpt: 74 },
      { label: "12:00", baseline: 448, optimised: 358, electricity: 342, occupancy: 86, hvacLoad: 84, cop: 3.9, temp: 21.8, setpoint: 21.5, humidity: 44, carbonBase: 98, carbonOpt: 78 },
      { label: "15:00", baseline: 432, optimised: 344, electricity: 329, occupancy: 79, hvacLoad: 80, cop: 3.9, temp: 21.7, setpoint: 21.5, humidity: 45, carbonBase: 95, carbonOpt: 75 },
      { label: "18:00", baseline: 340, optimised: 258, electricity: 238, occupancy: 38, hvacLoad: 58, cop: 3.7, temp: 21.1, setpoint: 21.0, humidity: 46, carbonBase: 75, carbonOpt: 56 },
      { label: "21:00", baseline: 230, optimised: 168, electricity: 158, occupancy: 11, hvacLoad: 30, cop: 3.5, temp: 20.2, setpoint: 20.0, humidity: 48, carbonBase: 51, carbonOpt: 37 },
    ],
  },
  "7d": {
    unit: "MWh",
    elecUnit: "MWh",
    carbonUnit: "tCO₂e",
    kpis: {
      consumption: "31.4 MWh",
      consumptionDelta: "Illustrative · −22% vs ref",
      electricity: "19.8 MWh",
      occupancy: "71% avg",
      co2: "462 ppm",
      alerts: "3",
      alertsDelta: "1 priority review",
      hvacEff: "COP 3.9",
    },
    series: [
      { label: "Mon", baseline: 6.4, optimised: 5.0, electricity: 3.2, occupancy: 76, hvacLoad: 74, cop: 3.8, temp: 21.4, setpoint: 21.5, humidity: 46, carbonBase: 1.4, carbonOpt: 1.1 },
      { label: "Tue", baseline: 6.7, optimised: 5.2, electricity: 3.4, occupancy: 82, hvacLoad: 79, cop: 3.9, temp: 21.6, setpoint: 21.5, humidity: 45, carbonBase: 1.5, carbonOpt: 1.15 },
      { label: "Wed", baseline: 6.8, optimised: 5.3, electricity: 3.4, occupancy: 85, hvacLoad: 81, cop: 3.9, temp: 21.5, setpoint: 21.5, humidity: 44, carbonBase: 1.5, carbonOpt: 1.18 },
      { label: "Thu", baseline: 6.5, optimised: 5.0, electricity: 3.2, occupancy: 78, hvacLoad: 75, cop: 3.8, temp: 21.3, setpoint: 21.5, humidity: 46, carbonBase: 1.42, carbonOpt: 1.1 },
      { label: "Fri", baseline: 5.9, optimised: 4.5, electricity: 2.9, occupancy: 62, hvacLoad: 64, cop: 3.8, temp: 21.2, setpoint: 21.5, humidity: 47, carbonBase: 1.3, carbonOpt: 0.99 },
      { label: "Sat", baseline: 3.9, optimised: 3.2, electricity: 1.9, occupancy: 18, hvacLoad: 29, cop: 3.6, temp: 20.1, setpoint: 20.0, humidity: 49, carbonBase: 0.86, carbonOpt: 0.7 },
      { label: "Sun", baseline: 3.7, optimised: 3.2, electricity: 1.8, occupancy: 12, hvacLoad: 26, cop: 3.6, temp: 19.9, setpoint: 20.0, humidity: 49, carbonBase: 0.81, carbonOpt: 0.69 },
    ],
  },
  "30d": {
    unit: "MWh",
    elecUnit: "MWh",
    carbonUnit: "tCO₂e",
    kpis: {
      consumption: "134 MWh",
      consumptionDelta: "Illustrative · −24% vs ref",
      electricity: "82 MWh",
      occupancy: "68% avg",
      co2: "465 ppm",
      alerts: "3",
      alertsDelta: "1 priority review",
      hvacEff: "COP 3.8",
    },
    series: [
      { label: "Wk 1", baseline: 46, optimised: 35, electricity: 21, occupancy: 64, hvacLoad: 69, cop: 3.7, temp: 21.2, setpoint: 21.5, humidity: 47, carbonBase: 10.1, carbonOpt: 7.7 },
      { label: "Wk 2", baseline: 44, optimised: 33, electricity: 20, occupancy: 72, hvacLoad: 74, cop: 3.8, temp: 21.5, setpoint: 21.5, humidity: 45, carbonBase: 9.7, carbonOpt: 7.3 },
      { label: "Wk 3", baseline: 45, optimised: 34, electricity: 21, occupancy: 70, hvacLoad: 72, cop: 3.9, temp: 21.4, setpoint: 21.5, humidity: 46, carbonBase: 9.9, carbonOpt: 7.5 },
      { label: "Wk 4", baseline: 42, optimised: 32, electricity: 20, occupancy: 66, hvacLoad: 68, cop: 3.8, temp: 21.3, setpoint: 21.5, humidity: 46, carbonBase: 9.2, carbonOpt: 7.0 },
    ],
  },
  "12m": {
    unit: "MWh",
    elecUnit: "MWh",
    carbonUnit: "tCO₂e",
    kpis: {
      consumption: "3,057 MWh",
      consumptionDelta: "Illustrative · −26% vs ref",
      electricity: "1,840 MWh",
      occupancy: "69% avg",
      co2: "468 ppm",
      alerts: "3",
      alertsDelta: "1 priority review",
      hvacEff: "COP 3.9",
    },
    series: [
      { label: "Jan", baseline: 420, optimised: 318, electricity: 184, occupancy: 64, hvacLoad: 82, cop: 3.5, temp: 21.1, setpoint: 21.5, humidity: 43, carbonBase: 92, carbonOpt: 70 },
      { label: "Feb", baseline: 398, optimised: 294, electricity: 172, occupancy: 67, hvacLoad: 78, cop: 3.6, temp: 21.2, setpoint: 21.5, humidity: 44, carbonBase: 88, carbonOpt: 65 },
      { label: "Mar", baseline: 365, optimised: 268, electricity: 162, occupancy: 70, hvacLoad: 70, cop: 3.8, temp: 21.3, setpoint: 21.5, humidity: 45, carbonBase: 80, carbonOpt: 59 },
      { label: "Apr", baseline: 310, optimised: 229, electricity: 146, occupancy: 68, hvacLoad: 58, cop: 4.0, temp: 21.4, setpoint: 21.5, humidity: 46, carbonBase: 68, carbonOpt: 50 },
      { label: "May", baseline: 286, optimised: 208, electricity: 138, occupancy: 71, hvacLoad: 52, cop: 4.1, temp: 21.5, setpoint: 21.5, humidity: 48, carbonBase: 63, carbonOpt: 46 },
      { label: "Jun", baseline: 302, optimised: 218, electricity: 148, occupancy: 72, hvacLoad: 64, cop: 4.0, temp: 21.8, setpoint: 21.5, humidity: 50, carbonBase: 66, carbonOpt: 48 },
      { label: "Jul", baseline: 325, optimised: 236, electricity: 161, occupancy: 69, hvacLoad: 73, cop: 3.9, temp: 22.0, setpoint: 21.5, humidity: 51, carbonBase: 72, carbonOpt: 52 },
      { label: "Aug", baseline: 318, optimised: 231, electricity: 158, occupancy: 63, hvacLoad: 70, cop: 3.9, temp: 21.9, setpoint: 21.5, humidity: 50, carbonBase: 70, carbonOpt: 51 },
      { label: "Sep", baseline: 295, optimised: 214, electricity: 144, occupancy: 73, hvacLoad: 56, cop: 4.0, temp: 21.5, setpoint: 21.5, humidity: 48, carbonBase: 65, carbonOpt: 47 },
      { label: "Oct", baseline: 342, optimised: 252, electricity: 156, occupancy: 74, hvacLoad: 64, cop: 3.8, temp: 21.3, setpoint: 21.5, humidity: 46, carbonBase: 75, carbonOpt: 55 },
      { label: "Nov", baseline: 388, optimised: 285, electricity: 168, occupancy: 71, hvacLoad: 76, cop: 3.6, temp: 21.2, setpoint: 21.5, humidity: 44, carbonBase: 85, carbonOpt: 63 },
      { label: "Dec", baseline: 412, optimised: 304, electricity: 176, occupancy: 62, hvacLoad: 80, cop: 3.5, temp: 21.0, setpoint: 21.5, humidity: 43, carbonBase: 91, carbonOpt: 67 },
    ],
  },
};

const PORTFOLIO_LOAD = [
  { zone: "HVAC Plant", value: 44 },
  { zone: "Lighting", value: 22 },
  { zone: "Small Power", value: 18 },
  { zone: "Chillers", value: 11 },
  { zone: "Other", value: 5 },
];

const ENERGY_MIX = [
  { name: "Grid Electric", value: 58, color: "#071527" },
  { name: "On-Site Solar", value: 19, color: "#0066FF" },
  { name: "Heat Recovery", value: 14, color: "#06B6D4" },
  { name: "Thermal / Gas", value: 9, color: "#94A3B8" },
];

const SYSTEM_HEALTH = [
  { name: "AHU-01 (Main Atrium)", status: "Optimal", health: 96, efficiency: "96%", state: "ok" as const, note: "Supply balanced" },
  { name: "Chiller Plant B", status: "Tuning", health: 89, efficiency: "89%", state: "info" as const, note: "COP auto-adjusting" },
  { name: "LTHW Boiler Loop", status: "Optimal", health: 94, efficiency: "94%", state: "ok" as const, note: "Weather compensated" },
  { name: "Riser 04 Flow Valve", status: "Alert Logged", health: 74, efficiency: "78%", state: "warn" as const, note: "Inspect actuator drift" },
  { name: "Lighting Zone 2–4", status: "Optimal", health: 98, efficiency: "98%", state: "ok" as const, note: "Daylight dimming active" },
];

const NOTIFICATIONS = [
  {
    id: "n1",
    title: "Simultaneous Heating/Cooling Prevented",
    site: "Zone 3 · North Wing",
    time: "12m ago",
    tone: "ok" as const,
    detail: "Deadband rule paused chilled beam call during warm-up cycle.",
  },
  {
    id: "n2",
    title: "Automated Plant Test Completed",
    site: "Central Plant Room",
    time: "1h ago",
    tone: "info" as const,
    detail: "Virtual Engineering routine verified 14 damper positions.",
  },
  {
    id: "n3",
    title: "Anomalous Night-Time Load Detected",
    site: "Sub-Meter E-07",
    time: "3h ago",
    tone: "warn" as const,
    detail: "Illustrative alert: +18 kW baseload outside occupied schedule.",
  },
  {
    id: "n4",
    title: "Air Quality Demand Boost Active",
    site: "Boardroom Suite · Floor 4",
    time: "4h ago",
    tone: "info" as const,
    detail: "CO₂ crossed 720 ppm — outdoor air fraction stepped up 12%.",
  },
];

const TABS: { id: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "energy", label: "Energy & Power", icon: Zap },
  { id: "hvac", label: "HVAC & Occupancy", icon: Users },
  { id: "fdd", label: "Faults & Health", icon: Bell },
  { id: "comfort", label: "Comfort & IAQ", icon: Thermometer },
  { id: "sustainability", label: "Sustainability", icon: Leaf },
];

const RANGES: { id: RangeKey; label: string }[] = [
  { id: "24h", label: "24H" },
  { id: "7d", label: "7D" },
  { id: "30d", label: "30D" },
  { id: "12m", label: "12M" },
];

export function BsmInteractiveDashboard({
  compact = false,
  productLabel = "Bubll Smart Matrix (BSM)",
}: {
  compact?: boolean;
  productLabel?: string;
}) {
  const [tab, setTab] = useState<TabKey>("energy");
  const [range, setRange] = useState<RangeKey>("12m");
  const [faultFilter, setFaultFilter] = useState<FaultFilter>("all");

  const activeData = DEMO_DATASETS[range];

  const filteredNotifications = useMemo(() => {
    if (faultFilter === "all") return NOTIFICATIONS;
    return NOTIFICATIONS.filter((n) => n.tone === faultFilter);
  }, [faultFilter]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_80px_rgba(7,21,39,0.09)]">
      {/* Top Application Chrome */}
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-slate-50/90 px-4 py-3.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-electric" />
          </div>
          <div className="hidden h-4 w-px bg-slate-200 sm:block" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-display text-[13.5px] font-bold text-navy-900">
                {productLabel}
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Demo Active
              </span>
            </div>
            <p className="flex items-center gap-1 text-[11px] text-slate-500">
              <Info className="h-3 w-3 shrink-0 text-electric" />
              Illustrative demonstration data — not real customer performance figures
            </p>
          </div>
        </div>

        {/* Date-Range Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500">
            <Calendar className="h-3.5 w-3.5" />
            Range
          </span>
          <div
            role="group"
            aria-label="Select chart date range"
            className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5"
          >
            {RANGES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRange(r.id)}
                className={cn(
                  "rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-all cursor-pointer",
                  range === r.id
                    ? "bg-electric text-white shadow-sm"
                    : "text-slate-600 hover:text-navy-900"
                )}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Tab Switcher */}
      <div className="overflow-x-auto border-b border-slate-200 bg-white px-4 py-2.5 sm:px-5">
        <div
          role="tablist"
          aria-label="Analytics dashboard modules"
          className="inline-flex min-w-max gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1"
        >
          {TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-all cursor-pointer",
                  active
                    ? "bg-navy-900 text-white shadow-sm"
                    : "text-slate-600 hover:bg-white hover:text-navy-900"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive KPI Strip */}
      <div className="grid grid-cols-2 divide-x divide-y divide-slate-100 border-b border-slate-100 sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
        {[
          { label: "Energy Consumption", value: activeData.kpis.consumption, delta: activeData.kpis.consumptionDelta, icon: Zap },
          { label: "Electricity Usage", value: activeData.kpis.electricity, delta: "Sub-metered sample", icon: Activity },
          { label: "Building Occupancy", value: activeData.kpis.occupancy, delta: "Zone sensors", icon: Users },
          { label: "HVAC Performance", value: activeData.kpis.hvacEff, delta: "Nominal plant", icon: Gauge },
          { label: "Indoor CO₂ Avg.", value: activeData.kpis.co2, delta: "Within target", icon: Wind },
          { label: "Open FDD Alerts", value: activeData.kpis.alerts, delta: activeData.kpis.alertsDelta, icon: Bell },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="p-3.5 sm:p-4">
              <div className="flex items-center justify-between gap-1 text-[11px] font-medium text-slate-500">
                <span className="truncate">{kpi.label}</span>
                <Icon className="h-3.5 w-3.5 shrink-0 text-electric" />
              </div>
              <div className="mt-1.5 font-display text-lg font-bold tracking-tight text-navy-900 tabular-nums sm:text-[19px]">
                {kpi.value}
              </div>
              <p className="mt-0.5 truncate text-[10.5px] text-slate-500">
                {kpi.delta}
              </p>
            </div>
          );
        })}
      </div>

      {/* Dynamic Interactive Panel Body */}
      <div className={cn("p-4 sm:p-6", compact ? "min-h-[320px]" : "min-h-[370px]")}>
        <AnimatePresence mode="wait">
          {/* TAB 1: ENERGY & ELECTRICITY */}
          {tab === "energy" && (
            <motion.div
              key={`energy-${range}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-display text-[15px] font-semibold text-navy-900">
                        Energy Consumption: Baseline vs Optimised ({activeData.unit})
                      </h4>
                      <p className="text-[12px] text-slate-500">
                        Illustrative historical trend across selected {range.toUpperCase()} window
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-[11.5px] text-slate-600">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                        Baseline
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-electric" />
                        Optimised
                      </span>
                    </div>
                  </div>
                  <div className="h-[235px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={activeData.series} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
                        <defs>
                          <linearGradient id="bsmOptGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0066FF" stopOpacity={0.25} />
                            <stop offset="95%" stopColor="#0066FF" stopOpacity={0.0} />
                          </linearGradient>
                          <linearGradient id="bsmBaseGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#94A3B8" stopOpacity={0.16} />
                            <stop offset="95%" stopColor="#94A3B8" stopOpacity={0.0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                        <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: 10,
                            border: "1px solid #E2E8F0",
                            boxShadow: "0 12px 30px rgba(7,21,39,0.1)",
                            fontSize: 12,
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="baseline"
                          name={`Baseline (${activeData.unit})`}
                          stroke="#94A3B8"
                          strokeWidth={1.8}
                          fill="url(#bsmBaseGrad)"
                          isAnimationActive
                        />
                        <Area
                          type="monotone"
                          dataKey="optimised"
                          name={`Optimised (${activeData.unit})`}
                          stroke="#0066FF"
                          strokeWidth={2.5}
                          fill="url(#bsmOptGrad)"
                          isAnimationActive
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-4">
                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <h4 className="font-display text-[13.5px] font-semibold text-navy-900">
                    Electricity Usage ({activeData.elecUnit})
                  </h4>
                  <p className="text-[11px] text-slate-500">Illustrative power profile</p>
                  <div className="mt-3 h-[110px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activeData.series} margin={{ top: 4, right: 2, left: -26, bottom: 0 }}>
                        <XAxis dataKey="label" tick={{ fontSize: 9.5, fill: "#64748B" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 9.5, fill: "#64748B" }} axisLine={false} tickLine={false} />
                        <Tooltip
                          contentStyle={{ borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 11.5 }}
                        />
                        <Bar
                          dataKey="electricity"
                          name={`Electricity (${activeData.elecUnit})`}
                          fill="#06B6D4"
                          radius={[4, 4, 0, 0]}
                          isAnimationActive
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
                  <h4 className="font-display text-[13.5px] font-semibold text-navy-900">
                    Load Distribution (%)
                  </h4>
                  <div className="mt-2 h-[125px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={PORTFOLIO_LOAD}
                        layout="vertical"
                        margin={{ top: 0, right: 12, left: 4, bottom: 0 }}
                      >
                        <XAxis type="number" hide />
                        <YAxis
                          type="category"
                          dataKey="zone"
                          width={76}
                          tick={{ fontSize: 10.5, fill: "#334155" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: "rgba(0,102,255,0.05)" }}
                          contentStyle={{ borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 11.5 }}
                        />
                        <Bar dataKey="value" name="Share (%)" fill="#071527" radius={[0, 5, 5, 0]} barSize={13} isAnimationActive />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 2: HVAC PERFORMANCE & OCCUPANCY */}
          {tab === "hvac" && (
            <motion.div
              key={`hvac-${range}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <h4 className="font-display text-[15px] font-semibold text-navy-900">
                  Building Occupancy (%) vs HVAC Thermal Load (%)
                </h4>
                <p className="text-[12px] text-slate-500 mb-3">
                  Demand-led ventilation and plant modulation aligned to live zone utilisation
                </p>
                <div className="h-[255px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={activeData.series} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }} />
                      <Legend wrapperStyle={{ fontSize: 11.5 }} />
                      <Bar dataKey="occupancy" name="Occupancy (%)" fill="#071527" radius={[5, 5, 0, 0]} barSize={20} isAnimationActive />
                      <Line type="monotone" dataKey="hvacLoad" name="HVAC Load (%)" stroke="#0066FF" strokeWidth={2.5} dot={{ r: 3.5 }} isAnimationActive />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <h4 className="font-display text-[14px] font-semibold text-navy-900">
                    HVAC Efficiency (COP Trend)
                  </h4>
                  <p className="text-[11px] text-slate-500 mb-2">
                    Coefficient of performance (illustrative demo series)
                  </p>
                  <div className="h-[155px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={activeData.series} margin={{ top: 6, right: 8, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                        <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                        <YAxis domain={[3.0, 4.4]} tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 11.5 }} />
                        <Line type="monotone" dataKey="cop" name="HVAC COP" stroke="#06B6D4" strokeWidth={2.5} dot={{ r: 3 }} isAnimationActive />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { zone: "Main Atrium", occ: "82%", state: "Optimal" },
                    { zone: "North Wing", occ: "68%", state: "Balanced" },
                    { zone: "South Floor", occ: "59%", state: "Eco Mode" },
                    { zone: "Meeting Suite", occ: "74%", state: "Boost Active" },
                  ].map((z) => (
                    <div key={z.zone} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[11.5px] font-semibold text-navy-900">{z.zone}</span>
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-slate-600">
                        {z.occ} · <span className="text-electric font-semibold">{z.state}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 3: EQUIPMENT HEALTH & FAULT NOTIFICATIONS */}
          {tab === "fdd" && (
            <motion.div
              key="fdd"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <h4 className="font-display text-[15px] font-semibold text-navy-900">
                  Equipment Health &amp; Automated Testing
                </h4>
                <p className="mt-0.5 text-[12px] text-slate-500">
                  Continuous plant health scoring replacing periodic paper-based checks
                </p>
                <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">
                  {SYSTEM_HEALTH.map((row) => (
                    <div key={row.name} className="px-4 py-3">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {row.state === "warn" ? (
                            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                          ) : (
                            <CheckCircle2
                              className={cn(
                                "h-4 w-4 shrink-0",
                                row.state === "ok" ? "text-emerald-600" : "text-electric"
                              )}
                            />
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-semibold text-navy-900">
                              {row.name}
                            </p>
                            <p className="text-[11px] text-slate-500">{row.note}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono text-[12px] font-semibold text-slate-700 tabular-nums">
                            {row.efficiency}
                          </span>
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold",
                              row.state === "ok" && "bg-emerald-50 text-emerald-700",
                              row.state === "info" && "bg-blue-50 text-electric",
                              row.state === "warn" && "bg-amber-50 text-amber-700"
                            )}
                          >
                            {row.status}
                          </span>
                        </div>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${row.health}%` }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          className={cn(
                            "h-full rounded-full",
                            row.state === "ok" && "bg-emerald-500",
                            row.state === "info" && "bg-electric",
                            row.state === "warn" && "bg-amber-500"
                          )}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="font-display text-[15px] font-semibold text-navy-900">
                      Fault Notifications
                    </h4>
                    <p className="text-[12px] text-slate-500">
                      Filterable demand-led maintenance feed
                    </p>
                  </div>
                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[10.5px] font-semibold">
                    {(["all", "warn", "info", "ok"] as FaultFilter[]).map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFaultFilter(f)}
                        className={cn(
                          "rounded-md px-2 py-1 capitalize transition-colors cursor-pointer",
                          faultFilter === f ? "bg-navy-900 text-white" : "text-slate-600 hover:text-navy-900"
                        )}
                      >
                        {f === "warn" ? "Priority" : f === "ok" ? "Prevented" : f}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-3.5 space-y-2.5">
                  {filteredNotifications.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[12.5px] font-semibold text-navy-900">
                          {item.title}
                        </span>
                        <span className="shrink-0 font-mono text-[10.5px] text-slate-400">
                          {item.time}
                        </span>
                      </div>
                      <p className="mt-1 text-[11.5px] text-slate-600">{item.detail}</p>
                      <p className="mt-1.5 font-mono text-[10.5px] font-medium text-electric">
                        {item.site}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* TAB 4: TEMPERATURE MONITORING, COMFORT & IAQ */}
          {tab === "comfort" && (
            <motion.div
              key={`comfort-${range}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <h4 className="font-display text-[15px] font-semibold text-navy-900">
                  Temperature Monitoring vs Setpoint (°C) &amp; Humidity (%)
                </h4>
                <p className="text-[12px] text-slate-500 mb-3">
                  Illustrative indoor environmental history across {range.toUpperCase()} period
                </p>
                <div className="h-[255px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={activeData.series} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis yAxisId="temp" domain={[18, 24]} tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis yAxisId="hum" orientation="right" domain={[35, 60]} tick={{ fontSize: 11, fill: "#94A3B8" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }} />
                      <Legend wrapperStyle={{ fontSize: 11.5 }} />
                      <Line yAxisId="temp" type="monotone" dataKey="temp" name="Avg Temp (°C)" stroke="#0066FF" strokeWidth={2.4} dot={{ r: 3 }} isAnimationActive />
                      <Line yAxisId="temp" type="monotone" dataKey="setpoint" name="Setpoint (°C)" stroke="#94A3B8" strokeWidth={1.6} strokeDasharray="5 5" dot={false} isAnimationActive />
                      <Line yAxisId="hum" type="monotone" dataKey="humidity" name="Humidity (%)" stroke="#06B6D4" strokeWidth={2} dot={false} isAnimationActive />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {[
                  {
                    title: "Thermal Comfort",
                    metric: "21.4 °C",
                    note: "Target band 20.5 – 22.5 °C across open-plan zones",
                    pct: 88,
                    icon: Thermometer,
                    barColor: "bg-electric",
                  },
                  {
                    title: "Relative Humidity",
                    metric: "46%",
                    note: "Balanced for occupant wellbeing & plant stability",
                    pct: 76,
                    icon: Droplets,
                    barColor: "bg-cyan-accent",
                  },
                  {
                    title: "Indoor Air Quality",
                    metric: activeData.kpis.co2 + " CO₂",
                    note: "Wireless LoWPAN/LoRa sensors feeding live ventilation",
                    pct: 92,
                    icon: Wind,
                    barColor: "bg-navy-900",
                  },
                ].map((env) => {
                  const Icon = env.icon;
                  return (
                    <div
                      key={env.title}
                      className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-electric">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-[11px] font-medium text-slate-500">{env.title}</p>
                            <p className="font-display text-lg font-bold text-navy-900 tabular-nums leading-tight">
                              {env.metric}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-navy-900 tabular-nums">
                          {env.pct}%
                        </span>
                      </div>
                      <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${env.pct}%` }}
                          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                          className={cn("h-full rounded-full", env.barColor)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* TAB 5: SUSTAINABILITY INDICATORS */}
          {tab === "sustainability" && (
            <motion.div
              key={`sust-${range}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <h4 className="font-display text-[15px] font-semibold text-navy-900">
                  Illustrative Carbon Intensity Reduction ({activeData.carbonUnit})
                </h4>
                <p className="text-[12px] text-slate-500 mb-3">
                  Estimated emissions comparison demonstrating ACIM-style reporting
                </p>
                <div className="h-[245px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={activeData.series} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                      <defs>
                        <linearGradient id="carbonOptGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #E2E8F0", fontSize: 12 }} />
                      <Legend wrapperStyle={{ fontSize: 11.5 }} />
                      <Area type="monotone" dataKey="carbonBase" name={`Baseline (${activeData.carbonUnit})`} stroke="#94A3B8" strokeWidth={1.8} fill="rgba(148,163,184,0.1)" isAnimationActive />
                      <Area type="monotone" dataKey="carbonOpt" name={`Optimised (${activeData.carbonUnit})`} stroke="#10B981" strokeWidth={2.5} fill="url(#carbonOptGrad)" isAnimationActive />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <h4 className="font-display text-[13.5px] font-semibold text-navy-900">
                    Illustrative Energy Supply Mix (%)
                  </h4>
                  <div className="mt-2 grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
                    <div className="h-[150px] w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={ENERGY_MIX}
                            dataKey="value"
                            nameKey="name"
                            innerRadius={40}
                            outerRadius={62}
                            paddingAngle={3}
                            isAnimationActive
                          >
                            {ENERGY_MIX.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #E2E8F0", fontSize: 11.5 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <ul className="space-y-2 text-[11.5px]">
                      {ENERGY_MIX.map((entry) => (
                        <li key={entry.name} className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium">
                            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                            {entry.name}
                          </span>
                          <span className="font-mono font-semibold text-navy-900 tabular-nums">
                            {entry.value}%
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: "Low-Carbon Alignment", value: "74%", note: "Demo target" },
                    { label: "Water Efficiency", value: "0.42 m³/m²", note: "Illustrative" },
                    { label: "ESG Audit Readiness", value: "Automated", note: "DataLake ready" },
                    { label: "Peak Load Shifted", value: "18%", note: "Sample period" },
                  ].map((ind) => (
                    <div key={ind.label} className="rounded-lg border border-slate-200 bg-white p-3">
                      <p className="text-[10.5px] font-medium text-slate-500">{ind.label}</p>
                      <p className="mt-1 font-display text-[15px] font-bold text-navy-900 tabular-nums">
                        {ind.value}
                      </p>
                      <p className="text-[10px] text-emerald-600 font-semibold">{ind.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
