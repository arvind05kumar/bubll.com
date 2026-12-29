"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, AlertCircle, Loader2, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const SUBJECT_OPTIONS = [
  "Book a Platform Demo",
  "Bubll Smart Matrix (BSM)",
  "Sentinll Asset Optimisation",
  "Bubll Command Workplace App",
  "IBOS Inquiry",
  "IoT & API Integration",
  "General Inquiry",
];

interface FieldErrors {
  name?: string[];
  email?: string[];
  phone?: string[];
  company?: string[];
  subject?: string[];
  message?: string[];
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const isDemo = searchParams.get("type") === "demo";

  const [inquiryType, setInquiryType] = useState<"contact" | "demo">(
    isDemo ? "demo" : "contact"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState(
    isDemo ? "Book a Platform Demo" : "General Inquiry"
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  useEffect(() => {
    if (searchParams.get("type") === "demo") {
      setInquiryType("demo");
      setSubject("Book a Platform Demo");
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          subject,
          message,
          inquiryType,
          website,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Please review your details and try again."
        );
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      setName("");
      setEmail("");
      setPhone("");
      setCompany("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Unable to reach the server. Please email sales@bubllautomation.com or call +44 (0)1293 771397."
      );
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_20px_60px_rgba(7,21,39,0.06)] sm:p-8 lg:p-10">
      {/* Mode Toggle */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-900">
            {inquiryType === "demo" ? "Book a Platform Demo" : "Send an Inquiry"}
          </h2>
          <p className="mt-1 text-[14px] text-slate-500">
            Speak directly with our UK building automation specialists.
          </p>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-1 shrink-0">
          {(["contact", "demo"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => {
                setInquiryType(mode);
                if (mode === "demo") setSubject("Book a Platform Demo");
              }}
              className={cn(
                "rounded-md px-3.5 py-1.5 text-[12.5px] font-semibold transition-all cursor-pointer",
                inquiryType === mode
                  ? "bg-navy-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-navy-900"
              )}
            >
              {mode === "demo" ? "Book a Demo" : "General Contact"}
            </button>
          ))}
        </div>
      </div>

      {status === "success" ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-emerald-950">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
            <div>
              <h3 className="font-display text-lg font-bold">
                Submission Confirmed
              </h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-emerald-900">
                {feedback}
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-4 inline-flex items-center rounded-lg border border-emerald-300 bg-white px-4 py-2 text-[13px] font-semibold text-emerald-900 hover:bg-emerald-50 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {/* Honeypot field hidden from users */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-[13px] font-semibold text-navy-900"
              >
                Full Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Morgan"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[14.5px] text-navy-900 placeholder:text-slate-400 transition-colors focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/15"
              />
              {fieldErrors.name && (
                <p className="mt-1 text-[12px] text-rose-600">{fieldErrors.name[0]}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-[13px] font-semibold text-navy-900"
              >
                Business Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.co.uk"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[14.5px] text-navy-900 placeholder:text-slate-400 transition-colors focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/15"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-[12px] text-rose-600">{fieldErrors.email[0]}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-[13px] font-semibold text-navy-900"
              >
                Phone Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+44 (0)..."
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[14.5px] text-navy-900 placeholder:text-slate-400 transition-colors focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/15"
              />
            </div>

            <div>
              <label
                htmlFor="company"
                className="mb-1.5 block text-[13px] font-semibold text-navy-900"
              >
                Company / Organisation *
              </label>
              <input
                id="company"
                name="company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Organisation name"
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[14.5px] text-navy-900 placeholder:text-slate-400 transition-colors focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/15"
              />
              {fieldErrors.company && (
                <p className="mt-1 text-[12px] text-rose-600">{fieldErrors.company[0]}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className="mb-1.5 block text-[13px] font-semibold text-navy-900"
            >
              Subject *
            </label>
            <select
              id="subject"
              name="subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-[14.5px] text-navy-900 transition-colors focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/15"
            >
              {SUBJECT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-1.5 block text-[13px] font-semibold text-navy-900"
            >
              Message &amp; Building Requirements *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us about your building portfolio, existing BEMS systems or sustainability goals..."
              className="w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-3 text-[14.5px] text-navy-900 placeholder:text-slate-400 transition-colors focus:border-electric focus:outline-none focus:ring-2 focus:ring-electric/15"
            />
            {fieldErrors.message && (
              <p className="mt-1 text-[12px] text-rose-600">{fieldErrors.message[0]}</p>
            )}
          </div>

          {status === "error" && feedback && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-[13.5px] text-rose-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{feedback}</span>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] text-slate-500">
              Protected by validation &amp; spam filtering.
            </p>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-navy-900 px-7 py-3.5 text-[14.5px] font-semibold text-white transition-all hover:bg-electric disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  {inquiryType === "demo" ? "Request Demo" : "Send Message"}
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
