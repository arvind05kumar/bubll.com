import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, AlertTriangle, FileCheck2, Users, Download } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { BsmInteractiveDashboard } from "@/components/dashboard/BsmInteractiveDashboard";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { SITE_CONFIG } from "@/lib/constants/site-data";

export const metadata: Metadata = {
  title: "Bubll Smart Matrix (BSM)",
  description:
    "Complete building analytics suite combining Energy Information System (EIS), Fault Detection & Diagnostics (FDD), automated auditing and occupant engagement.",
  alternates: { canonical: "/products/bsm" },
};

export default function BsmPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Flagship Platform · BSM"
        title="Embrace Sustainability With Bubll Smart Matrix."
        description="Optimise operational efficiency, improve environmental conditions and reduce energy consumption through a unified analytics suite spanning Energy Information Systems, FDD and remote engineering."
        imageSrc="/images/industry-commercial.jpg"
        imageAlt="Modern glass commercial office building facade"
        breadcrumb={[
          { label: "Products", href: "/products/bsm" },
          { label: "Bubll Smart Matrix" },
        ]}
        actions={
          <>
            <Link
              href="/contact?type=demo"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-electric transition-colors"
            >
              Book a BSM Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.brochurePath}
              download="BSM-Brochure.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-[14.5px] font-semibold text-navy-900 hover:border-navy-900 transition-colors"
            >
              <Download className="h-4 w-4" />
              Download Brochure
            </a>
          </>
        }
      />

      {/* Interactive Dashboard Showcase */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-10">
            <h2 className="font-display text-3xl font-bold tracking-tight text-navy-900">
              Explore the BSM Interface
            </h2>
            <p className="mt-3 text-[15.5px] text-slate-600">
              Switch between Energy Information System analytics, Fault Detection
              &amp; Diagnostics and indoor environmental comfort views.
            </p>
          </div>
          <BsmInteractiveDashboard />
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="border-t border-slate-200 bg-surface-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: BarChart3,
                title: "Energy Management (EIS)",
                body: "Consolidate utility and sub-meter readings, compare baselines, identify out-of-hours waste and publish verified carbon savings.",
              },
              {
                icon: AlertTriangle,
                title: "Fault Detection (FDD)",
                body: "Automated rule logic pinpoints drifting plant, simultaneous heating/cooling and failing valves before energy or comfort suffers.",
              },
              {
                icon: FileCheck2,
                title: "Reporting & Auditing",
                body: "Replace paper-led workflows with automated compliance reports, ESG disclosures and Power BI / DataLake exports.",
              },
              {
                icon: Users,
                title: "Occupant Engagement",
                body: "Use live energy displays and feedback workflows across buildings to reinforce positive, sustainability-first culture.",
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
          <div className="mt-10 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-electric hover:text-navy-900 transition-colors"
            >
              View full list of BSM System Features
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
