"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Cpu,
  Smartphone,
  Building2,
  Check,
} from "lucide-react";
import { PRODUCTS } from "@/lib/constants/site-data";
import { StaggerGrid, StaggerCard } from "@/components/animations/MotionPrimitives";
import { cn } from "@/lib/utils";

function ProductMiniPreview({ slug }: { slug: string }) {
  if (slug === "bsm") {
    return (
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-3">
          <span>Energy &amp; Fault Analytics</span>
          <span className="text-electric font-semibold">EIS · FDD</span>
        </div>
        <div className="flex items-end gap-1.5 h-16">
          {[38, 62, 54, 78, 48, 66, 84, 58, 72, 46].map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={cn(
                "flex-1 rounded-t-sm transition-all duration-500",
                i >= 6 ? "bg-electric" : "bg-navy-900/20"
              )}
            />
          ))}
        </div>
      </div>
    );
  }

  if (slug === "sentinll") {
    return (
      <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4">
        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
          <span>Virtual Engineering Centre</span>
          <span className="text-cyan-soft font-mono">ACIM</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { l: "LoRa", v: "Plug & Play" },
            { l: "Testing", v: "Automated" },
            { l: "Scope", v: "Portfolio" },
          ].map((item) => (
            <div key={item.l} className="rounded-lg border border-white/10 bg-navy-950/60 p-2.5">
              <div className="text-[10px] text-slate-400">{item.l}</div>
              <div className="mt-0.5 text-[11.5px] font-semibold text-white">{item.v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (slug === "bubll-command") {
    return (
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-3">
          <span>Workplace Mobile Suite</span>
          <span className="text-electric font-semibold">iOS · Android</span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-[11.5px] font-semibold text-navy-900">
          {["HVAC & Lighting", "Digital Access", "Room Booking", "Job Ticketing"].map(
            (chip) => (
              <div
                key={chip}
                className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-electric" />
                {chip}
              </div>
            )
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.04] p-4">
      <div className="flex items-center justify-between text-[11px] text-slate-400 mb-3">
        <span>Operating System Layer</span>
        <span className="text-cyan-soft font-mono">BSM Core</span>
      </div>
      <div className="space-y-2 text-[11.5px]">
        <div className="flex items-center justify-between rounded-lg bg-navy-950/70 px-3 py-2 border border-white/10">
          <span className="text-slate-300">Occupier &amp; Maintenance Apps</span>
          <span className="text-cyan-soft font-semibold">Included</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-navy-950/70 px-3 py-2 border border-white/10">
          <span className="text-slate-300">Remote Engineering</span>
          <span className="text-cyan-soft font-semibold">Active</span>
        </div>
      </div>
    </div>
  );
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  bsm: BarChart3,
  sentinll: Cpu,
  "bubll-command": Smartphone,
  ibos: Building2,
};

export function ProductEcosystem() {
  return (
    <section className="relative bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em] text-electric">
              Product Ecosystem
            </p>
            <h2 className="mt-3 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl lg:text-[48px] lg:leading-[1.08]">
              One Connected Suite. Four{" "}
              <em className="font-editorial italic font-normal text-electric">
                Purpose-Built
              </em>{" "}
              Platforms.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-slate-600">
            Deploy modular software from single spaces through to global
            portfolios — engineered on Bubll&apos;s patented open-protocol core.
          </p>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PRODUCTS.map((product) => {
            const Icon = ICONS[product.slug] ?? BarChart3;
            const dark = Boolean(product.darkSurface);

            return (
              <StaggerCard key={product.slug}>
                <div
                  className={cn(
                    "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-7 transition-all duration-300 sm:p-8",
                    dark
                      ? "border-navy-800 bg-navy-950 text-white hover:border-electric/60 shadow-[0_24px_60px_rgba(7,21,39,0.16)]"
                      : "border-slate-200 bg-white text-navy-900 hover:border-slate-300 shadow-[0_14px_40px_rgba(7,21,39,0.05)] hover:shadow-[0_24px_60px_rgba(7,21,39,0.09)]"
                  )}
                >
                  {dark && (
                    <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-electric/15 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-70" />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          "inline-flex h-11 w-11 items-center justify-center rounded-xl",
                          dark
                            ? "bg-white/10 text-cyan-soft"
                            : "bg-electric/10 text-electric"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]",
                          dark
                            ? "border border-white/15 bg-white/5 text-slate-300"
                            : "bg-slate-100 text-slate-600"
                        )}
                      >
                        {product.eyebrow}
                      </span>
                    </div>

                    <h3
                      className={cn(
                        "mt-6 font-avenue text-2xl font-medium tracking-[-0.015em] sm:text-[30px]",
                        dark ? "text-white" : "text-navy-900"
                      )}
                    >
                      {product.name}
                    </h3>
                    <p
                      className={cn(
                        "mt-3 text-[15px] leading-relaxed",
                        dark ? "text-slate-300" : "text-slate-600"
                      )}
                    >
                      {product.summary}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {product.highlights.map((h) => (
                        <li
                          key={h}
                          className={cn(
                            "flex items-start gap-2 text-[13px]",
                            dark ? "text-slate-200" : "text-slate-700"
                          )}
                        >
                          <Check
                            className={cn(
                              "mt-0.5 h-3.5 w-3.5 shrink-0",
                              dark ? "text-cyan-soft" : "text-electric"
                            )}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <ProductMiniPreview slug={product.slug} />
                  </div>

                  <div className="relative z-10 mt-7 pt-5 border-t border-current/10 flex items-center justify-between">
                    <Link
                      href={product.href}
                      className={cn(
                        "inline-flex items-center gap-2 text-[14.5px] font-semibold transition-colors",
                        dark
                          ? "text-white hover:text-cyan-soft"
                          : "text-navy-900 hover:text-electric"
                      )}
                    >
                      Learn More about {product.shortName}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
