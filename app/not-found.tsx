import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-white px-5 pt-24 pb-20 text-center">
      <div className="max-w-lg">
        <p className="text-[13px] font-semibold tracking-[0.04em] text-electric">
          404 — Page not found
        </p>
        <h1 className="mt-4 font-avenue text-4xl font-medium tracking-[-0.02em] text-navy-900 sm:text-5xl">
          This Space Isn&apos;t Connected Yet.
        </h1>
        <p className="mt-4 text-[15.5px] leading-relaxed text-slate-600">
          The page you&apos;re looking for may have moved or no longer exists.
          Return to the Bubll Automation homepage to explore our platforms.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-[14.5px] font-semibold text-white hover:bg-electric transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
