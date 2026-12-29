import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Thermometer, Sun, KeyRound, Calendar, Wrench, Bell } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { CommandMobileShowcase } from "@/components/products/CommandMobileShowcase";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";

export const metadata: Metadata = {
  title: "Bubll Command",
  description:
    "Modular workplace and occupant smart building app providing HVAC & lighting control, digital wallet access, room booking, car park booking and job ticketing.",
  alternates: { canonical: "/products/bubll-command" },
};

export default function BubllCommandPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Workplace App · Bubll Command"
        title="Deliver an Outstanding Occupant & Workplace Experience."
        description="Built on BSM's patented technology, Bubll Command connects people directly to their environments — scalable from a single room to entire portfolios on iOS and Android."
        imageSrc="/images/industry-commercial.jpg"
        imageAlt="Modern glass smart office building lobby"
        breadcrumb={[
          { label: "Products", href: "/products/bsm" },
          { label: "Bubll Command" },
        ]}
        actions={
          <Link
            href="/contact?type=demo"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-electric transition-colors"
          >
            Book a Command Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <CommandMobileShowcase />
        </div>
      </section>

      <section className="border-t border-slate-200 bg-surface-subtle py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <h2 className="font-display text-3xl font-bold text-navy-900 mb-10">
            Modular Capabilities
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Thermometer, title: "HVAC Control", body: "Intuitive space-by-space temperature and comfort adjustments with live management visibility." },
              { icon: Sun, title: "Lighting & Shading", body: "Direct scene and dimming controls eliminating complex on-site graphics." },
              { icon: KeyRound, title: "Mobile Digital Access", body: "Hands-free building entry via secure mobile access credentials and digital wallet integration." },
              { icon: Calendar, title: "Room & Car Park Booking", body: "Streamlined workplace reservations supporting hybrid schedules directly in one app." },
              { icon: Wrench, title: "Job Ticketing", body: "Enable occupants to log maintenance needs rapidly and help remote engineers triage multiple sites." },
              { icon: Bell, title: "Electronic Concierge & Notices", body: "Company notice boards, building updates and two-way occupant wellbeing surveys." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-electric/10 text-electric">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-slate-600">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
