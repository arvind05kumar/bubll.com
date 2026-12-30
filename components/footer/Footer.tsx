import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  ArrowUpRight,
  Download,
  LogIn,
} from "lucide-react";
import { SITE_CONFIG, INDUSTRIES } from "@/lib/constants/site-data";

export function Footer() {
  return (
    <footer className="relative bg-navy-950 text-slate-300 border-t border-white/10 overflow-hidden">
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-60" />
      <div className="pointer-events-none absolute -top-40 right-1/4 h-80 w-80 rounded-full bg-electric/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Top Brochure & Portal Band */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-10 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-cyan-soft">
              Resources
            </p>
            <h3 className="mt-1.5 font-display text-xl font-semibold text-white sm:text-2xl">
              Download the Bubll Smart Matrix (BSM) Brochure
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.brochurePath}
              download="BSM-Brochure.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-[14px] font-semibold text-navy-950 transition-all hover:bg-cyan-soft"
            >
              <Download className="h-4 w-4" />
              Download Brochure (PDF)
            </a>
            <a
              href={SITE_CONFIG.clientLoginUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-2.5 text-[14px] font-semibold text-white transition-all hover:border-white/40 hover:bg-white/10"
            >
              <LogIn className="h-4 w-4" />
              Client Login
            </a>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="Bubll Automation">
              <Image
                src="/logos/bubll-logo-white.png"
                alt="Bubll Automation"
                width={218}
                height={120}
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[14.5px] leading-relaxed text-slate-400">
              Multi-award-winning UK smart building automation, building energy
              management systems (BEMS), real-time analytics and IoT integration
              turning connected commercial infrastructure into sustainable, Net
              Zero–ready environments.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Bubll Automation on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-cyan-accent hover:text-cyan-soft"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Products
            </h4>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <Link href="/products/bsm" className="text-slate-400 hover:text-white transition-colors">
                  Bubll Smart Matrix (BSM)
                </Link>
              </li>
              <li>
                <Link href="/products/sentinll" className="text-slate-400 hover:text-white transition-colors">
                  Sentinll
                </Link>
              </li>
              <li>
                <Link href="/products/bubll-command" className="text-slate-400 hover:text-white transition-colors">
                  Bubll Command
                </Link>
              </li>
              <li>
                <Link href="/products/ibos" className="text-slate-400 hover:text-white transition-colors">
                  IBOS
                </Link>
              </li>
              <li>
                <Link href="/solutions" className="text-slate-400 hover:text-white transition-colors">
                  IoT Integration
                </Link>
              </li>
              <li>
                <Link href="/features" className="text-slate-400 hover:text-white transition-colors">
                  System Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Company
            </h4>
            <ul className="mt-5 space-y-3 text-[14px]">
              <li>
                <Link href="/" className="text-slate-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-slate-400 hover:text-white transition-colors">
                  Industries Served
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/contact?type=demo" className="inline-flex items-center gap-1 text-cyan-soft hover:text-white transition-colors">
                  Book a Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Industries quick links */}
          <div className="lg:col-span-2">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              Industries
            </h4>
            <ul className="mt-5 space-y-2.5 text-[13.5px]">
              {INDUSTRIES.slice(0, 6).map((ind) => (
                <li key={ind.id}>
                  <Link
                    href={`/industries#${ind.id}`}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {ind.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-2">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              UK Office
            </h4>
            <ul className="mt-5 space-y-3.5 text-[13.5px] text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-accent" />
                <span>
                  {SITE_CONFIG.contact.addressLine1},<br />
                  {SITE_CONFIG.contact.addressLine2},<br />
                  {SITE_CONFIG.contact.city}, {SITE_CONFIG.contact.postcode}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-cyan-accent" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cyan-accent" />
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Natural SEO Capabilities Summary */}
        <div className="border-t border-white/10 py-6 text-[12.5px] leading-relaxed text-slate-500">
          <p>
            <span className="font-medium text-slate-300">Core Capabilities:</span>{" "}
            Smart Building Automation · Building Energy Management Systems (BEMS)
            · Energy Information Systems (EIS) · Fault Detection &amp; Diagnostics
            (FDD) · Wireless IoT Sensor Integration (BACnet, Modbus, LoRaWAN,
            LoWPAN &amp; REST API) · Automated Meter Reading (AMR) · Carbon
            Reduction &amp; Net Zero Building Operations · Indoor Air Quality
            (IAQ) Monitoring · Commercial Real Estate &amp; Smart Office
            Analytics · Remote Virtual Engineering across Surrey &amp; the UK.
          </p>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-[13px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-conditions"
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
