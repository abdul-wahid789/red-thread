"use client";

import { useState, type FormEvent } from "react";
import { Loader2, Mail, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import { sendContactMessage } from "@/lib/api/contact";

const fieldClass =
  "h-10 w-full rounded-md border border-line bg-paper px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      notify.warning("Please fill in all contact form fields.");
      return;
    }

    setIsSending(true);
    try {
      await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim(),
        message: message.trim(),
      });

      notify.success(
        "Message sent to dispatch desk.",
        "Our team typically responds within 2 hours."
      );
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unable to send your message right now.";
      notify.error("Failed to send message.", errorMessage);
    } finally {
      setIsSending(false);
    }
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
            <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-thread-soft text-thread">
                  <Phone className="size-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-ink-muted">
                    24/7 Emergency Contact Number
                  </p>
                  <a
                    href="tel:+8801849450075"
                    className="mt-0.5 inline-block font-mono text-base font-semibold text-ink tabular-nums transition-colors hover:text-thread"
                  >
                    +88018 494 500 75
                  </a>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Direct volunteer &amp; hospital dispatch line
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href="https://wa.me/8801849450075"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4 shrink-0 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.68-1.4 1.3-1.94 1.38-.49.07-1.12.1-1.81-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.19.74-.86.94-1.16.2-.29.4-.24.67-.14.27.1 1.72.81 2.02.96.3.15.49.22.56.34.08.13.08.73-.16 1.41z" />
                  </svg>
                  WhatsApp
                </a>

                <a
                  href="https://t.me/+8801849450075"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-sky-500/30 bg-sky-500/10 px-3 text-xs font-semibold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4 shrink-0 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
                  </svg>
                  Telegram
                </a>
              </div>
            </div>

            <a
              href="mailto:abdulwahid.contact@gmail.com"
              className="group flex items-start gap-3.5 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-ink/40"
            >
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-paper text-ink transition-colors group-hover:border-thread/40 group-hover:text-thread">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-ink-muted">
                  Support Email
                </p>
                <p className="mt-0.5 truncate text-base font-semibold text-ink transition-colors group-hover:text-thread">
                  abdulwahid.contact@gmail.com
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Click to email · Typical response within 2 hours
                </p>
              </div>
            </a>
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
                disabled={isSending}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSending ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden="true" />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
