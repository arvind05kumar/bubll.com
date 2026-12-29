import { NextRequest, NextResponse } from "next/server";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";
import { contactSchema } from "@/lib/validation/contact";

// Simple per-instance rate limiter (max 6 submissions per IP per 10 minutes)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const prev = (rateMap.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (prev.length >= MAX_REQUESTS) return true;
  prev.push(now);
  rateMap.set(ip, prev);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "local";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many requests received from this connection. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Anti-spam honeypot check
    if (data.website && data.website.length > 0) {
      return NextResponse.json(
        { ok: false, error: "Spam protection triggered." },
        { status: 400 }
      );
    }

    const record = {
      id: `inq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      receivedAt: new Date().toISOString(),
      inquiryType: data.inquiryType,
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      company: data.company,
      subject: data.subject,
      message: data.message,
      source: "bubll-website",
    };

    // 1. Optional external webhook delivery (configured via env)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!res.ok) {
        throw new Error(`Webhook delivery returned status ${res.status}`);
      }
      return NextResponse.json({
        ok: true,
        id: record.id,
        channel: "webhook",
        message:
          "Thank you. Your inquiry has been received and our team will respond shortly.",
      });
    }

    // 2. Optional Resend email delivery (configured via env)
    const resendKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || "sales@bubllautomation.com";
    if (resendKey) {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || "website@bubllautomation.com";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `Bubll Website <${fromEmail}>`,
          to: [toEmail],
          reply_to: data.email,
          subject: `[${data.inquiryType === "demo" ? "Demo Request" : "Website Inquiry"}] ${data.subject} — ${data.company}`,
          text: [
            `Name: ${data.name}`,
            `Company: ${data.company}`,
            `Email: ${data.email}`,
            `Phone: ${data.phone || "Not provided"}`,
            `Type: ${data.inquiryType}`,
            `Subject: ${data.subject}`,
            "",
            data.message,
          ].join("\n"),
        }),
      });
      if (!res.ok) {
        throw new Error(`Email provider returned status ${res.status}`);
      }
      return NextResponse.json({
        ok: true,
        id: record.id,
        channel: "email",
        message:
          "Thank you. Your message has been sent to our UK engineering team.",
      });
    }

    // 3. Server-side JSONL persistence so local/self-hosted submissions truly persist
    //    (use writable /tmp on serverless platforms such as Vercel when no email/webhook env is configured)
    const defaultDir = process.env.VERCEL
      ? path.join("/tmp", "bubll-data")
      : path.join(process.cwd(), "data");
    const logDir = process.env.INQUIRIES_LOG_DIR || defaultDir;
    await mkdir(logDir, { recursive: true });
    await appendFile(
      path.join(logDir, "inquiries.jsonl"),
      JSON.stringify(record) + "\n",
      "utf8"
    );

    return NextResponse.json({
      ok: true,
      id: record.id,
      channel: "stored",
      message:
        "Thank you. Your inquiry has been logged for our team. You can also reach us directly at sales@bubllautomation.com or +44 (0)1293 771397.",
    });
  } catch (err) {
    console.error("Contact submission error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not complete your submission right now. Please email sales@bubllautomation.com or call +44 (0)1293 771397.",
      },
      { status: 500 }
    );
  }
}
