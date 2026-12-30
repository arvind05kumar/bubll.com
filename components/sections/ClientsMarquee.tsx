import Image from "next/image";
import { CLIENT_LOGOS } from "@/lib/constants/site-data";

export function ClientsMarquee() {
  // Duplicate array for seamless continuous loop
  const track = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section
      aria-label="Clients and partners"
      className="relative overflow-hidden border-y border-slate-200/80 bg-surface-subtle py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.04em] text-electric">
            Trusted Across the Industry
          </p>
          <h2 className="mt-2 font-avenue text-3xl font-medium tracking-[-0.02em] text-navy-900 sm:text-[36px]">
            Clients &amp;{" "}
            <em className="font-editorial italic font-normal text-electric">
              Delivery Partners
            </em>
          </h2>
        </div>
        <p className="max-w-sm text-[13.5px] text-slate-500">
          Verified organisations deploying and managing smart building estates
          with Bubll technology.
        </p>
      </div>

      <div className="relative">
        {/* Soft edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-surface-subtle to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-surface-subtle to-transparent sm:w-32" />

        <div className="animate-marquee flex items-center gap-6">
          {track.map((logo, idx) => (
            <div
              key={`${logo.name}-${idx}`}
              className="flex h-[84px] w-[196px] shrink-0 items-center justify-center rounded-xl bg-white p-2 border border-slate-200/70 shadow-[0_6px_18px_rgba(7,21,39,0.03)] transition-transform duration-300 hover:-translate-y-0.5"
              title={logo.name}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={298}
                height={129}
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
