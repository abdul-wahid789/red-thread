"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";

const fieldClass =
  "h-10 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      notify.warning("Please fill in all contact form fields.");
      return;
    }

    notify.success(
      "Message sent to dispatch desk.",
      "Our team typically responds within 2 hours."
    );
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <section id="contact" className="border-b border-line bg-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-10 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Info */}
        <Reveal className="flex flex-col gap-5 lg:col-span-5">
          <Badge variant="secondary" className="w-fit text-[11px] uppercase">
            Contact Us
          </Badge>
          <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            Reach our dispatch desk anytime.
          </h2>
          <p className="text-sm leading-[1.6] text-pretty text-ink-muted">
            Have a question about donor eligibility, hospital onboarding, or an
            active blood request? Send a message or call our 24/7 hotline
            directly.
          </p>

          <div className="flex flex-col gap-3 pt-1">
            <div className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-thread-soft text-thread">
                <Phone className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  24/7 Emergency Contact Number
                </p>
                <p className="mt-0.5 font-mono text-base font-semibold text-ink tabular-nums">
                  +88018 494 500 75
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Direct volunteer &amp; hospital dispatch line
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-paper text-ink border border-line">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-medium text-ink-muted">
                  Support Email
                </p>
                <p className="mt-0.5 text-base font-semibold text-ink">
                  abdulwahid.contact@gmail.com
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Typical response within 2 hours
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Right Form */}
        <Reveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-6"
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-name"
                  className="text-xs font-medium text-ink"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="e.g. Abdul Wahid"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={fieldClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-email"
                  className="text-xs font-medium text-ink"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-subject"
                className="text-xs font-medium text-ink"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Donor inquiry, hospital partnership, or urgent help"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={fieldClass}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-xs font-medium text-ink"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Tell us how our team can help..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-md border border-line bg-paper p-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10"
              />
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep"
              >
                <Send className="size-4" aria-hidden="true" />
                Send Message
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
