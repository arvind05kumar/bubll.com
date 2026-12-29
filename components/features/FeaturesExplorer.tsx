"use client";

import { useState, useMemo } from "react";
import {
  Search,
  ShieldCheck,
  Activity,
  LayoutDashboard,
  Database,
  Workflow,
  Check,
} from "lucide-react";
import { FEATURE_CATEGORIES } from "@/lib/constants/site-data";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Activity,
  LayoutDashboard,
  Database,
  Workflow,
};

export function FeaturesExplorer() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FEATURE_CATEGORIES.filter(
      (cat) => activeCategory === "all" || cat.id === activeCategory
    )
      .map((cat) => ({
        ...cat,
        features: q
          ? cat.features.filter(
              (f) =>
                f.name.toLowerCase().includes(q) ||
                f.detail.toLowerCase().includes(q)
            )
          : cat.features,
      }))
      .filter((cat) => cat.features.length > 0);
  }, [activeCategory, query]);

  return (
    <div className="space-y-10">
      {/* Controls */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer",
              activeCategory === "all"
                ? "border-navy-900 bg-navy-900 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
            )}
          >
            All Categories
          </button>
          {FEATURE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors cursor-pointer",
                activeCategory === cat.id
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-navy-900 hover:text-navy-900"
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter features..."
            aria-label="Filter BSM system features"
            className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-[14px] text-navy-900 placeholder:text-slate-400 focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/15"
          />
        </div>
      </div>

      {/* Category Groups */}
      <div className="space-y-10">
        {filtered.map((cat) => {
          const Icon = ICONS[cat.iconName] ?? Activity;
          return (
            <section
              key={cat.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-[0_12px_36px_rgba(7,21,39,0.04)]"
            >
              <div className="flex flex-col gap-3 border-b border-slate-100 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-display text-xl font-bold text-navy-900 sm:text-2xl">
                      {cat.title}
                    </h2>
                    <p className="mt-1 text-[14.5px] text-slate-600">{cat.description}</p>
                  </div>
                </div>
                <span className="shrink-0 self-start rounded-full bg-slate-100 px-3 py-1 text-[12px] font-semibold text-navy-900">
                  {cat.features.length} capabilities
                </span>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {cat.features.map((feat) => (
                  <div
                    key={feat.name}
                    className="rounded-xl border border-slate-200/80 bg-surface-subtle p-5 transition-colors hover:border-electric/40 hover:bg-white"
                  >
                    <div className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                      <div>
                        <h3 className="font-display text-[15px] font-semibold text-navy-900">
                          {feat.name}
                        </h3>
                        <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
                          {feat.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-surface-subtle py-14 text-center">
            <p className="font-display text-lg font-semibold text-navy-900">
              No matching features found
            </p>
            <p className="mt-1 text-[14px] text-slate-500">
              Try clearing your search or selecting another category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
