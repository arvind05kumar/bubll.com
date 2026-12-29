import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Blocks,
  TrendingUp,
  BrainCircuit,
  ShieldCheck,
  Library,
  Sliders,
  ArrowUpRight,
} from "lucide-react";
import {
  WHY_CHOOSE_FEATURES,
  INDUSTRIES,
} from "@/lib/constants/site-data";
import {
  Reveal,
  StaggerGrid,
  StaggerCard,
} from "@/components/animations/MotionPrimitives";
import { CinematicBuildingHero } from "@/components/hero/CinematicBuildingHero";
import { BsmInteractiveDashboard } from "@/components/dashboard/BsmInteractiveDashboard";
import { ConnectedBuildingExplorer } from "@/components/sections/ConnectedBuildingExplorer";
import { SustainabilityBand } from "@/components/sections/SustainabilityBand";
import { ProductEcosystem } from "@/components/sections/ProductEcosystem";
import { InteroperabilityNetwork } from "@/components/sections/InteroperabilityNetwork";
import { ClientsMarquee } from "@/components/sections/ClientsMarquee";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

const WHY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Blocks,
  TrendingUp,
  BrainCircuit,
  ShieldCheck,
  Library,
  Sliders,
};

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* SECTION 2 & 3 — FULL-BLEED CINEMATIC ARCHITECTURAL HERO → 3D/4D EXPLODED BUILDING & VERIFIED SPECS */}
      <CinematicBuildingHero />

      {/* SECTION 4 — INTRODUCING BUBLL SMART MATRIX (Interactive Dashboard) */}
      <section className="relative bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em] text-electric">
                  Introducing Bubll Smart Matrix
                </p>
                <h2 className="mt-3 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl lg:text-[48px] lg:leading-[1.08]">
                  Optimise Building Performance.{" "}
                  <em className="font-editorial italic font-normal text-electric">
                    Enhance Every Experience.
                  </em>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <p className="text-[15.5px] leading-relaxed text-slate-600">
                  Securely integrate asset operational data into a single
                  platform. The Bubll Smart Matrix (BSM) suite unites an Energy
                  Information System (EIS), Fault Detection &amp; Diagnostics
                  (FDD), performance auditing and occupant engagement.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.12}>
            <BsmInteractiveDashboard />
          </Reveal>

          {/* Compact capability strip beneath dashboard */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              "Building Analytics",
              "Energy Information System",
              "Fault Detection (FDD)",
              "Operational Reporting",
              "Occupant Engagement",
              "Real-Time Monitoring",
            ].map((cap) => (
              <div
                key={cap}
                className="flex items-center gap-2 rounded-lg border border-slate-200/80 bg-surface-subtle px-3.5 py-2.5 text-[12.5px] font-semibold text-navy-900"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — CONNECTED BUILDING SYSTEMS (Interactive 3D Digital Twin) */}
      <section className="relative border-t border-slate-200/80 bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em] text-electric">
              Interactive 3D Smart Building Model
            </p>
            <h2 className="mt-3 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
              Every Building System,{" "}
              <em className="font-editorial italic font-normal text-electric">
                Connected
              </em>{" "}
              Through One Platform.
            </h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
              Orbit the 3D building, toggle X-Ray facade mode, or hover and
              click HVAC, lighting, environmental sensors, security, energy
              meters, water monitoring and IoT devices to inspect animated
              connections into the Bubll core hub.
            </p>
          </Reveal>

          <ConnectedBuildingExplorer />
        </div>
      </section>

      {/* SECTION 6 — SUSTAINABILITY */}
      <SustainabilityBand />

      {/* SECTION 7 — WHY CHOOSE BUBLL */}
      <section className="relative bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl">
            <Reveal>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em] text-electric">
                Why Choose Bubll
              </p>
              <h2 className="mt-3 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl lg:text-[48px] lg:leading-[1.08]">
                Built for Clarity, Autonomy &amp;{" "}
                <em className="font-editorial italic font-normal text-electric">
                  Enterprise Scale.
                </em>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
                All the insights you need in one accessible remote platform —
                combining plug-and-play open-protocol deployment with flexible
                managed or self-serve operations.
              </p>
            </Reveal>
          </div>

          <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((feat) => {
              const Icon = WHY_ICONS[feat.iconName] ?? Blocks;
              return (
                <StaggerCard key={feat.number}>
                  <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:border-electric/40 hover:shadow-[0_20px_50px_rgba(7,21,39,0.07)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-navy-900 transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-[12px] font-semibold text-slate-400">
                          {feat.number}
                        </span>
                      </div>
                      <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-navy-900">
                        {feat.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </StaggerCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 8 — PRODUCT ECOSYSTEM */}
      <ProductEcosystem />

      {/* SECTION 9 — TECHNOLOGY & INTEROPERABILITY (Dark Contrast Band) */}
      <InteroperabilityNetwork />

      {/* SECTION 10 — INDUSTRIES SERVED */}
      <section className="relative bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em] text-electric">
                Sectors Served
              </p>
              <h2 className="mt-3 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl lg:text-[48px] lg:leading-[1.08]">
                Engineered for Every{" "}
                <em className="font-editorial italic font-normal text-electric">
                  Built Environment.
                </em>
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-navy-900 hover:text-electric transition-colors"
            >
              View all 8 industries
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((sector) => (
              <StaggerCard key={sector.id}>
                <Link
                  href={`/industries#${sector.id}`}
                  className="group relative flex aspect-[4/4.6] flex-col justify-end overflow-hidden rounded-2xl border border-slate-200 bg-navy-900 p-5 shadow-[0_12px_30px_rgba(7,21,39,0.08)]"
                >
                  <Image
                    src={sector.image}
                    alt={`${sector.name} building sector`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
                  <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="relative z-10">
                    <h3 className="font-display text-lg font-bold text-white">
                      {sector.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-slate-200">
                      {sector.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold text-cyan-soft transition-transform group-hover:translate-x-0.5">
                      Explore sector
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </StaggerCard>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 11 — CLIENTS & PARTNERS MARQUEE */}
      <ClientsMarquee />

      {/* SECTION 12 — TESTIMONIALS */}
      <TestimonialsCarousel />

      {/* SECTION 13 — FINAL CTA (Dark Contrast Band) */}
      <FinalCtaBand />
    </div>
  );
}
