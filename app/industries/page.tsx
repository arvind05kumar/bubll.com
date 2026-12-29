import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { INDUSTRIES } from "@/lib/constants/site-data";
import { ParallaxArchImage } from "@/components/visuals/ParallaxArchImage";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export const metadata: Metadata = {
  title: "Industries Served",
  description:
    "Bubll Automation powers smart buildings across Commercial & Industrial, Residential, Leisure, Retail, Healthcare, Education, Banking and Data Centres.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Industries Served"
        title="Built for Every Sector of the Built Environment."
        description="From mission-critical data centres and Grade-A London offices to hospitals, campuses and multi-site retail estates, Bubll scales effortlessly to your operational needs."
        imageSrc="/images/sustainability-architecture.jpg"
        imageAlt="Modern sustainable commercial architecture with glass facade"
        breadcrumb={[{ label: "Industries" }]}
      />

      {/* Quick Anchor Bar */}
      <div className="border-b border-slate-200 bg-surface-subtle">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-4 flex flex-wrap gap-2">
          {INDUSTRIES.map((sector) => (
            <a
              key={sector.id}
              href={`#${sector.id}`}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-navy-900 hover:border-electric hover:text-electric transition-colors"
            >
              {sector.name}
            </a>
          ))}
        </div>
      </div>

      {/* Alternating Editorial Industry Rows */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 space-y-20 lg:space-y-28">
          {INDUSTRIES.map((sector, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <article
                key={sector.id}
                id={sector.id}
                className="scroll-mt-28 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center"
              >
                <div
                  className={
                    reversed ? "lg:col-span-6 lg:order-2" : "lg:col-span-6"
                  }
                >
                  <ParallaxArchImage
                    src={sector.image}
                    alt={`${sector.name} smart building environment`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    containerClassName="aspect-[4/3] shadow-[0_20px_50px_rgba(7,21,39,0.08)]"
                    parallaxOffset={22}
                    tag={`Sector 0${idx + 1}`}
                    caption={sector.name}
                  />
                </div>

                <div
                  className={
                    reversed ? "lg:col-span-6 lg:order-1" : "lg:col-span-6"
                  }
                >
                  <span className="font-mono text-[12px] font-semibold text-electric">
                    0{idx + 1} / 08
                  </span>
                  <h2 className="mt-2 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-4xl">
                    {sector.name}
                  </h2>
                  <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
                    {sector.description}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {sector.focusPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-[14.5px] font-medium text-navy-900"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-electric/10 text-electric">
                          <Check className="h-3 w-3" />
                        </span>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link
                      href={`/contact?type=demo`}
                      className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy-900 hover:text-electric transition-colors"
                    >
                      Discuss your {sector.shortLabel.toLowerCase()} estate
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
