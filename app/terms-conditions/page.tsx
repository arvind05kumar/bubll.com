import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SITE_CONFIG } from "@/lib/constants/site-data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing use of Bubll Automation websites, platforms and subscription services.",
  alternates: { canonical: "/terms-conditions" },
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Definitions and terms governing customer access to Bubll Automation Ltd software platforms and services."
        breadcrumb={[{ label: "Terms & Conditions" }]}
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6 text-[15.5px] leading-[1.75] text-slate-700">
          <h2 className="font-display text-2xl font-bold text-navy-900">
            Definitions
          </h2>
          <p>
            <strong>&ldquo;Bubll&rdquo;</strong> refers to{" "}
            {SITE_CONFIG.legalName}. Bubll Automation reserves the right to vary
            these Terms from time to time. These Terms supersede any prior Terms
            of Service.
          </p>
          <p>
            <strong>&ldquo;Customer&rdquo;</strong> means the person or entity
            that entered an agreement with Bubll Automation for services and
            derives benefit from a subscription to Bubll Automation Services.
          </p>
          <p>
            <strong>&ldquo;Customer Data&rdquo;</strong> means all information
            submitted by or on behalf of the Customer, or collected via any
            Bubll Automation Service.
          </p>
          <p>
            <strong>&ldquo;Services&rdquo;</strong> means any product or
            software-as-a-service provided by Bubll Automation, including the
            platform hosting Customer Data and data acquisition services.
          </p>
          <p>
            <strong>&ldquo;User&rdquo;</strong> means any individual invited or
            authorised by the Customer to access Customer Data using Bubll
            Automation Services.
          </p>
          <h2 className="font-display text-2xl font-bold text-navy-900 pt-4">
            Enquiries
          </h2>
          <p>
            Questions regarding these Terms &amp; Conditions may be directed to{" "}
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="text-electric underline underline-offset-2"
            >
              {SITE_CONFIG.contact.email}
            </a>{" "}
            or by calling {SITE_CONFIG.contact.phoneDisplay}.
          </p>
          <p className="pt-4 text-[13.5px] text-slate-500">
            For the full published legal text, please visit{" "}
            <a
              href="https://www.bubllautomation.com/terms-conditions/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-electric hover:underline"
            >
              bubllautomation.com/terms-conditions
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
