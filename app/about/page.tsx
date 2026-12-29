import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Compass, Leaf } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { COMPANY_STATS, COMPANY_TIMELINE } from "@/lib/constants/site-data";
import { CountUpStat } from "@/components/animations/MotionPrimitives";
import { ParallaxArchImage } from "@/components/visuals/ParallaxArchImage";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Bubll Automation's journey, collective 100+ years of Building Automation, IT and Energy Management experience, and commitment to sustainable buildings.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="About Bubll Automation"
        title="Ensuring Buildings Perform Into the Future."
        description="Close to a decade in the making and backed by circa 100 years of collective Building Automation, IT and Energy Management expertise — built to make intelligent buildings accessible across every asset size."
        imageSrc="/images/about-headquarters.jpg"
        imageAlt="Modern architectural engineering interior"
        breadcrumb={[{ label: "About Us" }]}
        actions={
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-electric transition-colors"
          >
            Connect With Our Team
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Studio Visual + Story */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <ParallaxArchImage
                src="/images/about-headquarters.jpg"
                alt="Modern engineering workspace reflecting Bubll Automation's design and technology focus"
                sizes="(max-width: 1024px) 100vw, 50vw"
                containerClassName="aspect-[16/10] shadow-[0_24px_60px_rgba(7,21,39,0.1)]"
                parallaxOffset={22}
                tag="Smart Workspace"
                caption="Engineering · Building Automation · Sustainability"
              />
            </div>
            <div className="lg:col-span-6 space-y-5 text-[15.5px] leading-[1.72] text-slate-600">
              <h2 className="font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl">
                Challenging Convention Through{" "}
                <em className="font-editorial italic font-normal text-electric">
                  Practical Innovation.
                </em>
              </h2>
              <p>
                The BSM team&apos;s collective experience spans circa 100 years
                across Building Automation, IT and Energy Management. Combining
                these disciplines enabled a platform engineered from the ground
                up to overcome the limitations of legacy building systems.
              </p>
              <p>
                Our journey began close to ten years ago with a commitment to
                delivering state-of-the-art smart, connected building technology
                at a cost point that encourages widespread adoption across all
                building types and sizes.
              </p>
              <p>
                By leveraging plug-and-play IoT integration and two-way REST API
                connectivity alongside our deep understanding of building
                operations and maintenance, we help keep clients ahead of an
                ever-evolving sustainability landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="border-y border-slate-200 bg-surface-subtle py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {COMPANY_STATS.map((stat) => (
            <div key={stat.id} className="border-l border-slate-300 pl-4">
              <div className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                <CountUpStat
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-1.5 text-[13px] font-semibold text-navy-900">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission, Vision, Sustainability */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Our Mission",
                body: "Driven by passion to challenge convention, empowering customers to take greater control of their buildings and turn operational data into measurable outcomes.",
              },
              {
                icon: ShieldCheck,
                title: "Compliance & Transparency",
                body: "Our automated rules and reporting engine replaces paper-led operations with data-centric techniques, supporting regulatory compliance and continuous improvement.",
              },
              {
                icon: Leaf,
                title: "Sustainability Ethos",
                body: "Energy dashboards reinforce positive actions across buildings, raising awareness and publishing verified energy, operational and carbon savings figures.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-8 shadow-[0_12px_36px_rgba(7,21,39,0.04)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey Timeline (Dark contrast band) */}
      <section className="relative overflow-hidden bg-navy-950 py-24 text-white">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-60" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-cyan-soft">
              Our Journey
            </p>
            <h2 className="mt-3 font-avenue text-3xl font-medium tracking-[-0.02em] sm:text-4xl lg:text-[44px]">
              Sentinll Was a Journey,{" "}
              <em className="font-editorial italic font-normal text-cyan-soft">
                Not a Destination.
              </em>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {COMPANY_TIMELINE.map((step, i) => (
              <div
                key={step.period}
                className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-soft">
                  0{i + 1} · {step.period}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ClientsMarquee />
      <FinalCtaBand />
    </div>
  );
}
