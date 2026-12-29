import Link from "next/link";
import { ArrowRight, MessageSquare } from "lucide-react";
import { MagneticButton } from "@/components/animations/MotionPrimitives";

export function FinalCtaBand({
  headline = "Ready to Make Your Buildings Smarter?",
  subtitle = "Discover how Bubll can transform your building operations through intelligent technology and actionable insights.",
}: {
  headline?: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-24 text-white lg:py-28">
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-70" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-electric/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-cyan-accent/20 blur-3xl" />

      {/* Decorative SVG telemetry arcs */}
      <svg
        viewBox="0 0 1200 320"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path
          d="M 0 260 Q 320 120 600 180 T 1200 80"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="1.2"
          strokeDasharray="6 8"
          className="animate-dash-flow"
        />
        <path
          d="M 0 120 Q 380 280 720 140 T 1200 220"
          fill="none"
          stroke="#0066FF"
          strokeWidth="1.2"
          strokeDasharray="4 10"
          className="animate-dash-flow"
        />
      </svg>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.22em] text-cyan-soft">
          Start Your Transformation
        </p>
        <h2 className="mt-4 font-avenue text-3xl font-medium tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px] lg:leading-[1.06]">
          {headline}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-relaxed text-slate-300">
          {subtitle}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <MagneticButton>
            <Link
              href="/contact?type=demo"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-[15px] font-semibold text-navy-950 transition-all hover:bg-cyan-soft shadow-[0_14px_40px_rgba(0,0,0,0.25)]"
            >
              Book a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-7 py-3.5 text-[15px] font-semibold text-white transition-all hover:border-white/50 hover:bg-white/10"
            >
              <MessageSquare className="h-4 w-4" />
              Connect With Us
            </Link>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
