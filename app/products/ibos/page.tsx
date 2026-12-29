import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Cpu, Smartphone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { SITE_CONFIG } from "@/lib/constants/site-data";

export const metadata: Metadata = {
  title: "IBOS — Intelligent Building Operating System",
  description:
    "IBOS is an Intelligent Building Operating System built on BSM's patented platform for automated operations, remote engineering and healthier workspaces.",
  alternates: { canonical: "/products/ibos" },
};

export default function IbosPage() {
  return (
    <div className="bg-white">
      <PageHero
        dark
        eyebrow="Intelligent Building Operating System · IBOS"
        title="Smart Buildings Through an Intelligent Operating System."
        description="Built on top of BSM's patented platform, IBOS automates and optimises building operations through advanced IoT technology, remote engineering and dedicated occupier & maintenance mobile interfaces."
        imageSrc="/images/industry-datacentre.jpg"
        imageAlt="Connected building infrastructure racks"
        breadcrumb={[
          { label: "Products", href: "/products/bsm" },
          { label: "IBOS" },
        ]}
        actions={
          <>
            <Link
              href="/contact?type=demo"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-[14.5px] font-semibold text-navy-950 hover:bg-cyan-soft transition-colors"
            >
              Talk to an Expert
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.workmanPartnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Workman LLP Partner Info
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </>
        }
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                icon: Building2,
                title: "Automated Building Operations",
                body: "Continuously gather, analyse and turn live telemetry into automated operational actions supporting Net Zero carbon reduction goals.",
              },
              {
                icon: Cpu,
                title: "Easy Installation & Scalable Architecture",
                body: "Designed for simple deployment across single spaces through to multi-building estates using open-protocol communications.",
              },
              {
                icon: Smartphone,
                title: "Occupier & Maintenance Mobile Apps",
                body: "Empower local occupant control while enabling a single engineer to support multiple sites remotely via smart mobile devices.",
              },
              {
                icon: ShieldCheck,
                title: "Custom Future-Proof REST API Engine",
                body: "Connect building control and monitoring systems directly with third-party applications for limitless workflow extensibility.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_10px_30px_rgba(7,21,39,0.04)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-5 font-display text-xl font-bold text-navy-900">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-slate-200 bg-surface-subtle p-7 sm:p-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-electric">
                Partner Reference
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-navy-900">
                Workman LLP Building Technology Services
              </h3>
              <p className="mt-1 max-w-2xl text-[14px] text-slate-600">
                For additional information on IBOS deployment through Workman
                LLP&apos;s Building Technology Services, visit their official
                service page.
              </p>
            </div>
            <a
              href={SITE_CONFIG.workmanPartnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-[14px] font-semibold text-white hover:bg-electric transition-colors"
            >
              Visit Workman LLP
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
