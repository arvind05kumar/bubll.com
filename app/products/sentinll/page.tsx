import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, Leaf, Activity, Radio, ShieldCheck, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { BsmInteractiveDashboard } from "@/components/dashboard/BsmInteractiveDashboard";
import { InteroperabilityNetwork } from "@/components/sections/InteroperabilityNetwork";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export const metadata: Metadata = {
  title: "Sentinll",
  description:
    "Built on BSM's patented technology, Sentinll delivers system visualisation, Virtual Engineering Centre testing, ACIM carbon reporting and autonomous optimisation.",
  alternates: { canonical: "/products/sentinll" },
};

export default function SentinllPage() {
  return (
    <div className="bg-white">
      <PageHero
        dark
        eyebrow="Asset Visualisation & Optimisation · Sentinll"
        title="Transcend Real Estate Management Convention."
        description="Built on BSM's patented technology, Sentinll empowers asset managers and real estate teams to visualise, analyse and autonomously optimise single spaces through to multi-site portfolios."
        imageSrc="/images/industry-banking.jpg"
        imageAlt="Modern glass office towers looking upward"
        breadcrumb={[
          { label: "Products", href: "/products/bsm" },
          { label: "Sentinll" },
        ]}
        actions={
          <Link
            href="/contact?type=demo"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-[14.5px] font-semibold text-navy-950 hover:bg-cyan-soft transition-colors"
          >
            Request a Sentinll Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Core Pillars */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-electric">
              It&apos;s Not Just Data, It&apos;s Our Futures
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Data-Led Maintenance &amp; Autonomous Optimisation.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
              Translate building data into actionable insight. Sentinll uses
              secure open-protocol technology to gather telemetry from every
              critical discipline and drive continuous improvement planning.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Activity,
                title: "Virtual Engineering Centre",
                body: "Execute automated plant performance testing to uncover poorly performing assets — backed by detailed diagnostic analysis reports.",
              },
              {
                icon: Leaf,
                title: "Adaptive Carbon Intensity Modelling",
                body: "Track, model and lower carbon footprints across single buildings or complex district heating estates.",
              },
              {
                icon: Radio,
                title: "Automated Meter Reading & Condition Monitoring",
                body: "Capture utility consumption and live asset health without manual site walks or theoretical paper schedules.",
              },
              {
                icon: Cpu,
                title: "Plug-and-Play Wireless IoT",
                body: "Add battery-powered LoWPAN and LoRa sensors exposed directly as BACnet objects without modifying existing site BEMS.",
              },
              {
                icon: ShieldCheck,
                title: "Remote Alarming & Monitoring",
                body: "Two-way alerting, cyber-secure connectivity and role-based portfolio oversight for distributed engineering teams.",
              },
              {
                icon: CheckCircle2,
                title: "Two-Way Occupant Wellbeing",
                body: "Gauge optimum comfort conditions using tabulated and graphical feedback alongside notice boards and REST API integrations.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_10px_30px_rgba(7,21,39,0.04)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-cyan-soft">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Analytics Dashboard on Sentinll Page */}
      <section className="border-t border-slate-200 bg-surface-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-10">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-electric">
              Portfolio Intelligence
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-navy-900">
              Visualise Energy, Equipment Health &amp; Carbon in One View.
            </h2>
            <p className="mt-3 text-[15.5px] text-slate-600">
              Explore illustrative Sentinll analytics spanning energy consumption,
              occupancy modulation, HVAC performance, automated plant testing and
              sustainability indicators.
            </p>
          </div>
          <BsmInteractiveDashboard productLabel="Sentinll Analytics Platform" />
        </div>
      </section>

      <InteroperabilityNetwork />
      <FinalCtaBand />
    </div>
  );
}
