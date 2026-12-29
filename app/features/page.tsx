import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FeaturesExplorer } from "@/components/features/FeaturesExplorer";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export const metadata: Metadata = {
  title: "System Features",
  description:
    "Explore the complete technical feature set of Bubll Smart Matrix (BSM): cyber security, ACIM, autonomous optimisation, API integrations and continuous commissioning.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <div className="bg-surface-subtle">
      <PageHero
        eyebrow="Technical Capabilities"
        title="BSM System Features."
        description="A comprehensive breakdown of the connectivity, security, analytics, reporting and continuous commissioning capabilities powering Bubll Automation."
        breadcrumb={[
          { label: "Solutions", href: "/solutions" },
          { label: "System Features" },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <FeaturesExplorer />
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
