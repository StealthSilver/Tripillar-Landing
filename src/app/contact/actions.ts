"use server";

import { headers } from "next/headers";
import { createTransport } from "nodemailer";
import { contact } from "@/lib/site";

export type EnquiryResult = { status: "sent" | "invalid" | "busy" | "failed" };

const limits = { name: 100, email: 200, phone: 40, type: 40, message: 5000 };

/** At most this many messages from one address in ten minutes. Kept in memory, so each server instance counts on its own. */
const MOST = 5;
const WINDOW = 10 * 60 * 1000;
const recent = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW) recent.delete(key);
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW);
  if (times.length >= MOST) return true;
  recent.set(ip, [...times, now]);
  return false;
}

/** Emails an enquiry to Tripillar through its own mailbox. The settings are explained in .env.example. */
export async function sendEnquiry(data: FormData): Promise<EnquiryResult> {
  const get = (name: string) => {
    const value = data.get(name);
    return typeof value === "string" ? value.trim() : "";
  };
  // People never see this field, so only a program fills it in. It is told all went well, and nothing is sent.
  if (get("company_site")) return { status: "sent" };

  const line = (name: string) => get(name).replace(/\s+/g, " ");
  const enquiry = { name: line("name"), email: line("email"), phone: line("phone"), type: line("type"), message: get("message") };
  const tooLong = Object.entries(limits).some(([name, limit]) => enquiry[name as keyof typeof enquiry].length > limit);
  if (!enquiry.name || !enquiry.message || !/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(enquiry.email) || tooLong) {
    return { status: "invalid" };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) return { status: "busy" };

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, ENQUIRY_TO } = process.env;
  if (!SMTP_PASSWORD) {
    console.error("Enquiry not sent: SMTP_PASSWORD is not set. See .env.example.");
    return { status: "failed" };
  }

  const port = Number(SMTP_PORT || 465);
  const user = SMTP_USER || contact.email;
  const transport = createTransport({
    host: SMTP_HOST || "mail.tripillar.org",
    port,
    secure: port === 465,
    requireTLS: true,
    auth: { user, pass: SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transport.sendMail({
      // Sent from our own mailbox so it isn't marked as spam. Replying still writes to the visitor.
      from: { name: "Tripillar website", address: user },
      to: ENQUIRY_TO || contact.email,
      replyTo: { name: enquiry.name, address: enquiry.email },
      subject: `Website enquiry from ${enquiry.name}${enquiry.type && ` (${enquiry.type})`}`,
      text: [
        enquiry.message,
        "",
        "---",
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Phone: ${enquiry.phone || "not given"}`,
        `Writing as: ${enquiry.type || "not given"}`,
      ].join("\n"),
    });
    return { status: "sent" };
  } catch (error) {
    console.error("Enquiry not sent:", error instanceof Error ? error.message : error);
    return { status: "failed" };
  }
}
