import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { SITE_CONFIG } from "@/lib/constants/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy notice governing data collection, processing and usage practices for Bubll Automation.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Bubll Automation collects, protects and processes personal information across our website, platform and subscription services."
        breadcrumb={[{ label: "Privacy Policy" }]}
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-6 text-[15.5px] leading-[1.75] text-slate-700">
          <p>
            We at {SITE_CONFIG.name} are committed to protecting your privacy.
            This Privacy Notice applies to our Website (bubllautomation.com),
            Platform and Subscription Service and governs our data collection,
            processing and usage practices.
          </p>
          <h2 className="font-display text-2xl font-bold text-navy-900 pt-4">
            Scope &amp; Definitions
          </h2>
          <p>
            <strong>&ldquo;Platform&rdquo;</strong> means the hosted environment
            for our software and the data we collect.{" "}
            <strong>&ldquo;Subscription Service&rdquo;</strong> means the grant
            of access to our software features and hosted data.{" "}
            <strong>&ldquo;Website&rdquo;</strong> means the webpages through
            which customers and partners interact with {SITE_CONFIG.name}.
          </p>
          <h2 className="font-display text-2xl font-bold text-navy-900 pt-4">
            Information You Submit
          </h2>
          <p>
            When you submit an inquiry or request a demonstration via our
            contact form, we process the contact details you provide (name,
            business email, phone, company and message) strictly to respond to
            your request and deliver relevant product information.
          </p>
          <h2 className="font-display text-2xl font-bold text-navy-900 pt-4">
            Contact &amp; Data Requests
          </h2>
          <p>
            For questions regarding this Privacy Notice or to request access or
            correction of your personal information, please contact{" "}
            <a
              href={SITE_CONFIG.contact.emailHref}
              className="text-electric underline underline-offset-2"
            >
              {SITE_CONFIG.contact.email}
            </a>{" "}
            or write to {SITE_CONFIG.contact.fullAddress}.
          </p>
          <p className="pt-4 text-[13.5px] text-slate-500">
            For the full published legal text, please visit{" "}
            <a
              href="https://www.bubllautomation.com/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-electric hover:underline"
            >
              bubllautomation.com/privacy-policy
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
