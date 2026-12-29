import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Radio, Layers, Server, Network, Cpu, Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { InteroperabilityNetwork } from "@/components/sections/InteroperabilityNetwork";
import { ConnectedBuildingExplorer } from "@/components/sections/ConnectedBuildingExplorer";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export const metadata: Metadata = {
  title: "IoT Integration & Solutions",
  description:
    "Open-protocol interoperability, battery-powered LoWPAN & LoRa wireless sensors, two-way REST APIs and manufacturer-agnostic data consolidation.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Solutions & IoT Integration"
        title="Seamless Interoperability Across Legacy & Next-Gen Systems."
        description="Bridge conventional open-protocol BEMS platforms with encrypted plug-and-play wireless sensors and third-party enterprise applications — all inside one unified platform."
        imageSrc="/images/industry-datacentre.jpg"
        imageAlt="Connected server rack and enterprise automation infrastructure"
        breadcrumb={[{ label: "Solutions" }]}
        actions={
          <Link
            href="/contact?type=demo"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-electric transition-colors"
          >
            Talk to an Integration Engineer
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Four pillars from iot-service page */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Server,
                title: "Conventional Building Management",
                body: "Leverage data from open-protocol and legacy BEMS platforms with unrivalled simplicity.",
              },
              {
                icon: Radio,
                title: "Plug-and-Play Wireless Sensors",
                body: "Add battery-powered LoWPAN and LoRa devices exposed natively as BACnet objects — pull the battery tab and scan.",
              },
              {
                icon: Network,
                title: "3rd Party Systems & REST APIs",
                body: "Integrate access control, room booking, CAFM and digital recognition platforms using two-way REST APIs.",
              },
              {
                icon: Layers,
                title: "Unified Data Consolidation",
                body: "Consolidate vertical and horizontal networks onto a single platform to unlock portfolio-wide digital insight.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_10px_30px_rgba(7,21,39,0.04)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 font-display text-lg font-bold text-navy-900">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-slate-600">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl border border-slate-200 bg-surface-subtle p-7 sm:p-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-3 py-1 text-[11.5px] font-semibold text-navy-900">
                <Cpu className="h-3.5 w-3.5 text-electric" />
                LoWPAN &amp; LoRa Retrofit Architecture
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                Increased Data Density Without Modifying Site BEMS.
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                Each unique parameter from connected wireless devices becomes
                immediately available inside Sentinll&apos;s rules and actions
                environment — creating overarching strategies rapidly and
                cost-effectively.
              </p>
            </div>
            <div className="lg:col-span-5">
              <ul className="space-y-3 text-[14px] font-medium text-navy-900">
                {[
                  "Securely encrypted wireless telemetry",
                  "Zero disruption to existing control panels",
                  "Manufacturer-agnostic future-proof design",
                  "Scales from single spaces to district heating schemes",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric">
                      <Check className="h-3 w-3" />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <InteroperabilityNetwork />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12">
            <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900">
              Explore All 11 Connected Disciplines
            </h2>
          </div>
          <ConnectedBuildingExplorer />
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
