import { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, LogIn, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { SITE_CONFIG } from "@/lib/constants/site-data";

export const metadata: Metadata = {
  title: "Contact & Book a Demo",
  description:
    "Contact Bubll Automation in Salfords, Surrey, United Kingdom. Book a live demo or speak with our smart building automation specialists.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-surface-subtle">
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Talk About Smarter Building Operations."
        description="Submit an inquiry or request a live platform demonstration. Our Surrey-based UK team will respond promptly."
        breadcrumb={[{ label: "Contact" }]}
      />

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-slate-200 bg-white p-10 text-slate-500">
                    Loading form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>

            {/* Verified UK Office Details + Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_12px_36px_rgba(7,21,39,0.04)]">
                <h2 className="font-display text-xl font-bold text-navy-900">
                  UK Head Office
                </h2>
                <ul className="mt-6 space-y-5 text-[14.5px] text-slate-600">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-electric/10 text-electric">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-semibold text-navy-900">Office Address</p>
                      <p className="mt-0.5 leading-relaxed">
                        {SITE_CONFIG.contact.addressLine1}
                        <br />
                        {SITE_CONFIG.contact.addressLine2}
                        <br />
                        {SITE_CONFIG.contact.city}, {SITE_CONFIG.contact.postcode}
                        <br />
                        {SITE_CONFIG.contact.country}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-electric/10 text-electric">
                      <Clock className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-semibold text-navy-900">Business Hours</p>
                      <p className="mt-0.5">{SITE_CONFIG.contact.hours}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-electric/10 text-electric">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-semibold text-navy-900">Phone</p>
                      <a
                        href={SITE_CONFIG.contact.phoneHref}
                        className="mt-0.5 inline-block hover:text-electric transition-colors"
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-electric/10 text-electric">
                      <Mail className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-semibold text-navy-900">Email</p>
                      <a
                        href={SITE_CONFIG.contact.emailHref}
                        className="mt-0.5 inline-block hover:text-electric transition-colors"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 border-t border-slate-100 pt-5">
                  <a
                    href={SITE_CONFIG.clientLoginUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-navy-900 hover:text-electric transition-colors"
                  >
                    <LogIn className="h-4 w-4" />
                    Existing customer? Access Client Login
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_36px_rgba(7,21,39,0.04)]">
                <iframe
                  title="Bubll Automation Office Location — Salfords, Surrey"
                  src={SITE_CONFIG.contact.mapEmbedUrl}
                  width="100%"
                  height="280"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
