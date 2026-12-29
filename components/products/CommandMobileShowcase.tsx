"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Thermometer,
  Sun,
  KeyRound,
  Calendar,
  Wrench,
  Minus,
  Plus,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

type Screen = "hvac" | "lighting" | "access" | "booking" | "tickets";

export function CommandMobileShowcase() {
  const [screen, setScreen] = useState<Screen>("hvac");
  const [temp, setTemp] = useState(21.5);
  const [lightLevel, setLightLevel] = useState(72);

  const tabs: { id: Screen; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: "hvac", label: "HVAC Control", icon: Thermometer },
    { id: "lighting", label: "Lighting", icon: Sun },
    { id: "access", label: "Digital Access", icon: KeyRound },
    { id: "booking", label: "Bookings", icon: Calendar },
    { id: "tickets", label: "Job Ticketing", icon: Wrench },
  ];

  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
      {/* Selector List */}
      <div className="lg:col-span-6 space-y-3">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-electric mb-2">
          Interactive Mobile Preview
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Buy It Once. Customise It Many Times.
        </h2>
        <p className="text-[15.5px] leading-relaxed text-slate-600 mb-6">
          Tap any module to preview how occupants, managers and engineers
          interact with smart spaces directly from iOS and Android devices.
        </p>

        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = screen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setScreen(tab.id)}
              className={cn(
                "flex w-full items-center gap-4 rounded-xl border px-4 py-3.5 text-left transition-all cursor-pointer",
                active
                  ? "border-navy-900 bg-navy-900 text-white shadow-[0_12px_30px_rgba(7,21,39,0.16)]"
                  : "border-slate-200 bg-white text-navy-900 hover:border-slate-300 hover:bg-slate-50"
              )}
            >
              <span
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-lg",
                  active ? "bg-electric text-white" : "bg-slate-100 text-electric"
                )}
              >
                <Icon className="h-4 w-4" />
              </span>
              <span className="font-display text-[15px] font-semibold">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Phone Mockup */}
      <div className="lg:col-span-6 flex justify-center">
        <div className="w-[310px] rounded-[40px] border-[10px] border-navy-950 bg-slate-50 shadow-[0_32px_80px_rgba(7,21,39,0.22)] overflow-hidden">
          <div className="flex items-center justify-between bg-navy-950 px-6 py-3 text-[11px] font-medium text-white">
            <span>09:41</span>
            <span className="h-1.5 w-16 rounded-full bg-white/20" />
            <span>Bubll</span>
          </div>

          <div className="bg-white p-5 min-h-[430px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {screen === "hvac" && (
                <motion.div
                  key="hvac"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-electric">
                      Zone 4 · Meeting Suite
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-navy-900">
                      Climate Setpoint
                    </h4>
                  </div>

                  <div className="flex flex-col items-center justify-center rounded-2xl bg-slate-50 border border-slate-200 py-8">
                    <span className="font-display text-5xl font-bold text-navy-900 tabular-nums">
                      {temp.toFixed(1)}°
                    </span>
                    <span className="mt-1 text-[12px] text-slate-500">Target Temperature (C)</span>
                    <div className="mt-5 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setTemp((t) => Math.max(17, +(t - 0.5).toFixed(1)))}
                        aria-label="Decrease temperature"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-navy-900 hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setTemp((t) => Math.min(26, +(t + 0.5).toFixed(1)))}
                        aria-label="Increase temperature"
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 text-white hover:bg-electric cursor-pointer"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {screen === "lighting" && (
                <motion.div
                  key="lighting"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-electric">
                      Lighting &amp; Shading
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-navy-900">
                      Workspace Dimming
                    </h4>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                    <div className="flex justify-between text-[13px] font-semibold text-navy-900">
                      <span>Brightness</span>
                      <span className="tabular-nums text-electric">{lightLevel}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      value={lightLevel}
                      onChange={(e) => setLightLevel(Number(e.target.value))}
                      aria-label="Lighting brightness percentage"
                      className="mt-4 w-full accent-electric cursor-pointer"
                    />
                    <div className="mt-5 grid grid-cols-2 gap-2 text-[12px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setLightLevel(85)}
                        className="rounded-lg border border-slate-200 bg-white py-2 text-navy-900 hover:border-electric cursor-pointer"
                      >
                        Focus Scene
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightLevel(45)}
                        className="rounded-lg border border-slate-200 bg-white py-2 text-navy-900 hover:border-electric cursor-pointer"
                      >
                        Presentation
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {screen === "access" && (
                <motion.div
                  key="access"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-electric">
                      Mobile Wallet Credentials
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-navy-900">
                      Hands-Free Access
                    </h4>
                  </div>
                  <div className="rounded-2xl bg-navy-950 p-6 text-white shadow-lg">
                    <div className="flex items-center justify-between">
                      <KeyRound className="h-6 w-6 text-cyan-soft" />
                      <span className="rounded-full bg-cyan-soft/15 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-soft">
                        Encrypted
                      </span>
                    </div>
                    <p className="mt-6 text-[11px] uppercase tracking-wider text-slate-400">
                      Demo Pass
                    </p>
                    <p className="mt-1 font-display text-lg font-bold">
                      Occupant Building Pass
                    </p>
                    <p className="mt-3 text-[12px] text-slate-300">
                      Main Reception · Turnstiles · Lifts
                    </p>
                  </div>
                </motion.div>
              )}

              {screen === "booking" && (
                <motion.div
                  key="booking"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-electric">
                      Workplace Services
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-navy-900">
                      Room &amp; Car Park Booking
                    </h4>
                  </div>
                  {[
                    { name: "Boardroom 2B", time: "Available · 10:00 – 12:00" },
                    { name: "Focus Pod 04", time: "Available · All afternoon" },
                    { name: "EV Bay #08", time: "Reserved · 09:00 – 17:30" },
                  ].map((item) => (
                    <div
                      key={item.name}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                    >
                      <div className="font-display text-[14px] font-bold text-navy-900">
                        {item.name}
                      </div>
                      <div className="mt-0.5 text-[12px] text-slate-500">{item.time}</div>
                    </div>
                  ))}
                </motion.div>
              )}

              {screen === "tickets" && (
                <motion.div
                  key="tickets"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-electric">
                      Facilities Support
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-navy-900">
                      Job Ticketing &amp; Feedback
                    </h4>
                  </div>
                  {[
                    { title: "Atrium airflow request", status: "Resolved" },
                    { title: "Meeting room screen check", status: "In Progress" },
                  ].map((t) => (
                    <div
                      key={t.title}
                      className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                    >
                      <span className="text-[13px] font-semibold text-navy-900">{t.title}</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        {t.status}
                      </span>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <p className="mt-6 text-center text-[10.5px] text-slate-400">
              Bubll Command · Illustrative mobile interface preview
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
