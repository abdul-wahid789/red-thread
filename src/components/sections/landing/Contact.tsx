"use client";

import { useState, type FormEvent } from "react";

import { cn } from "@/lib/utils";
import { CONTACT_PHONE_PLACEHOLDER, EMERGENCY_NOTE } from "./content";
import {
  container,
  inkCta,
  metaTag,
  sectionLead,
  sectionTitle,
} from "./styles";

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/+$/, "");

type Status =
  | "idle"
  | "submitting"
  | "sent"
  | "invalid"
  | "failed"
  | "unconfigured";

const fieldWrap =
  "border-b border-line pb-2 transition-colors duration-150 focus-within:border-ink motion-reduce:transition-none";
const fieldLabel = "block text-xs font-medium text-ink-muted";
const fieldInput = cn(
  "mt-1.5 h-9 w-full rounded-sm bg-transparent text-[16px] text-ink outline-none sm:text-[15px]",
  "placeholder:text-slate-500",
  "focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
);

function Feedback({ status }: { status: Status }) {
  if (status === "idle" || status === "submitting") return null;

  const message =
    status === "sent"
      ? "Message received. The RedThread team will get back to you."
      : status === "unconfigured"
        ? "Not sent — the contact endpoint isn't connected in this build yet. Its destination is still [TBD]."
        : status === "invalid"
          ? "Please add your name, a valid email, and a message before sending."
          : "Your message wasn't sent. Check your connection and try again.";

  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(
        "rounded-lg border px-4 py-3 text-[13px] leading-relaxed",
        status === "sent"
          ? "border-ink/20 bg-paper text-ink"
          : "border-line bg-paper text-ink-muted"
      )}
    >
      {message}
    </p>
  );
}

/**
 * Contact section (FR-P4): form + phone placeholder. The number and the
 * `/contact` inbox are still [TBD]; when NEXT_PUBLIC_API_BASE_URL is set the
 * form posts to `POST /api/v1/contact` and otherwise says plainly that nothing
 * was sent.
 */
export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus("invalid");
      return;
    }

    if (!API_BASE) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Contact request failed: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-line"
    >
      <div className={`${container} py-16 lg:py-24`}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 id="contact-heading" className={sectionTitle}>
              Talk to a person.
            </h2>
            <p className={`${sectionLead} mt-4 max-w-[26rem]`}>
              Questions about a request, donating, or working with RedThread?
              Send a message and the team will get back to you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="font-mono text-[clamp(1.5rem,3vw,2.125rem)] leading-none font-medium tracking-[-0.03em] text-ink">
                {CONTACT_PHONE_PLACEHOLDER}
              </span>
              <span className={metaTag}>Number TBD</span>
            </div>

            <p className="mt-6 max-w-[25rem] border-t border-line pt-4 text-[13px] leading-relaxed text-ink-muted">
              {EMERGENCY_NOTE}
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className={fieldWrap}>
                <label htmlFor="contact-name" className={fieldLabel}>
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  className={fieldInput}
                />
              </div>

              <div className={fieldWrap}>
                <label htmlFor="contact-email" className={fieldLabel}>
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={fieldInput}
                />
              </div>

              <div className={fieldWrap}>
                <label htmlFor="contact-message" className={fieldLabel}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="How can we help?"
                  className={cn(fieldInput, "h-auto min-h-24 resize-none py-1 leading-relaxed")}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className={inkCta}
                >
                  {status === "submitting" ? "Sending..." : "Send message"}
                </button>
                <p className="max-w-[17rem] text-xs leading-relaxed text-ink-muted">
                  Contact destination is [TBD] in the API — not connected in
                  this build yet.
                </p>
              </div>

              <Feedback status={status} />
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
