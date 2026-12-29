"use client";

import Link from "next/link";
import { ArrowRight, Leaf, Cpu, BarChart2 } from "lucide-react";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { ParallaxArchImage } from "@/components/visuals/ParallaxArchImage";

export function SustainabilityBand() {
  return (
    <section
      id="sustainability"
      className="relative overflow-hidden bg-surface-subtle py-24 lg:py-32 border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial Copy */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em] text-electric">
                Sustainability &amp; Carbon Reduction
              </p>
              <h2 className="mt-3 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
                Building a Smarter, More{" "}
                <em className="font-editorial italic font-normal text-electric">
                  Sustainable Future.
                </em>
              </h2>
              <p className="mt-5 text-[15.5px] leading-relaxed text-slate-600">
                Our machine learning algorithm organises your building data
                automatically, making optimisation faster and more effective.
                Bubll connects easily to most Building Automation Systems
                requiring only our compact Edge Device hardware.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: Cpu,
                    title: "Minimal Edge Hardware",
                    body: "Rapid retrofit deployment without disruptive plant-room re-engineering.",
                  },
                  {
                    icon: BarChart2,
                    title: "Adaptive Carbon Intensity Modelling",
                    body: "Align operational schedules with lower-carbon grid windows and ESG reporting.",
                  },
                  {
                    icon: Leaf,
                    title: "Verified Reporting Transparency",
                    body: "Publish operational and carbon savings harvested through BSM analytics.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-electric shadow-sm">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-[15px] font-semibold text-navy-900">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] leading-relaxed text-slate-600">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/contact?type=demo"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-electric"
                >
                  Book a Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products/bsm"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-[14px] font-semibold text-navy-900 transition-colors hover:border-navy-900"
                >
                  Explore BSM Analytics
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Large Architectural Photography + Clean Verified Overlay */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_28px_80px_rgba(7,21,39,0.1)]">
                <div className="relative aspect-[16/10] w-full">
                  <ParallaxArchImage
                    src="/images/sustainability-architecture.jpg"
                    alt="Modern sustainable smart building with sculpted white concrete facade, glass curtain wall and planted terraces"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    containerClassName="h-full w-full rounded-none border-0"
                    parallaxOffset={26}
                    tag="Sustainable Architecture"
                    caption="Net Zero Ready · Adaptive Carbon Intensity Modelling"
                  />
                </div>

                {/* Bottom Architectural Metrics Bar */}
                <div className="grid grid-cols-1 divide-y divide-slate-200 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Average Reduction
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-navy-900 tabular-nums">
                      25%
                    </p>
                    <p className="mt-0.5 text-[12px] text-slate-500">
                      Energy, operating cost &amp; carbon
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Annual Carbon Impact
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-navy-900 tabular-nums">
                      142K+ t
                    </p>
                    <p className="mt-0.5 text-[12px] text-slate-500">
                      Tonnes of CO₂ saved per year
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Annual Energy Saved
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-navy-900 tabular-nums">
                      630M+ kWh
                    </p>
                    <p className="mt-0.5 text-[12px] text-slate-500">
                      Reported across connected stock
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
