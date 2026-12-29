import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  dark = false,
  actions,
  imageSrc,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: { label: string; href?: string }[];
  dark?: boolean;
  actions?: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pb-24 border-b",
        dark
          ? "bg-navy-950 text-white border-white/10"
          : "bg-white text-navy-900 border-slate-200/80"
      )}
    >
      {/* Optional masked architectural photography backdrop */}
      {imageSrc && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt ?? ""}
            fill
            priority
            sizes="100vw"
            className={cn(
              "object-cover object-center",
              dark
                ? "opacity-25 [mask-image:linear-gradient(to_left,black_18%,transparent_78%)]"
                : "opacity-[0.18] [mask-image:linear-gradient(to_left,black_16%,transparent_72%)]"
            )}
          />
          <div
            className={cn(
              "absolute inset-0",
              dark
                ? "bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/55"
                : "bg-gradient-to-r from-white via-white/92 to-white/60"
            )}
          />
        </div>
      )}

      <div
        className={cn(
          "pointer-events-none absolute inset-0 opacity-65",
          dark ? "bg-arch-grid-dark" : "bg-arch-grid"
        )}
      />
      <div
        className={cn(
          "pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full blur-3xl",
          dark ? "bg-electric/20" : "bg-electric/[0.06]"
        )}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className={cn(
            "mb-6 flex flex-wrap items-center gap-1.5 text-[12.5px] font-medium",
            dark ? "text-slate-400" : "text-slate-500"
          )}
        >
          <Link
            href="/"
            className={cn(
              "transition-colors",
              dark ? "hover:text-white" : "hover:text-navy-900"
            )}
          >
            Home
          </Link>
          {breadcrumb.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" />
              {item.href ? (
                <Link
                  href={item.href}
                  className={cn(
                    "transition-colors",
                    dark ? "hover:text-white" : "hover:text-navy-900"
                  )}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={dark ? "text-cyan-soft" : "text-navy-900"}>
                  {item.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <p
          className={cn(
            "font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em]",
            dark ? "text-cyan-soft" : "text-electric"
          )}
        >
          {eyebrow}
        </p>
        <h1
          className={cn(
            "mt-3.5 max-w-4xl font-avenue text-[34px] font-medium tracking-[-0.02em] sm:text-5xl lg:text-[58px] lg:leading-[1.06]",
            dark ? "text-white" : "text-navy-900"
          )}
        >
          {title}
        </h1>
        <p
          className={cn(
            "mt-5 max-w-2xl text-[16.5px] leading-[1.68]",
            dark ? "text-slate-300" : "text-slate-600"
          )}
        >
          {description}
        </p>

        {actions && <div className="mt-8 flex flex-wrap gap-3.5">{actions}</div>}
      </div>
    </section>
  );
}
