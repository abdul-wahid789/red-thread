import { Plus } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { DONATION_FAQS } from "./content";
import { container, sectionLead, sectionTitle } from "./styles";

/**
 * Static donation Q&A: general answers about eligibility, preparation, the
 * process, and aftercare (mirrors FR-P9 topics) with a medical-advice
 * disclaimer. Uses native <details> so it is keyboard-operable without JS.
 */
export function Questions() {
  return (
    <section
      id="questions"
      aria-labelledby="questions-heading"
      className="border-t border-line"
    >
      <div className={`${container} py-16 lg:py-20`}>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <h2 id="questions-heading" className={sectionTitle}>
              Donation questions
            </h2>
            <p className={`${sectionLead} mt-4 max-w-[24rem]`}>
              Plain answers about eligibility, preparation, the process and
              aftercare — before you pledge.
            </p>
            <p className="mt-6 max-w-[24rem] border-t border-line pt-4 text-[13px] leading-relaxed text-ink-muted">
              General information only, not personal medical advice. For your
              own health, consult a healthcare professional. In an emergency,
              call 999.
            </p>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.08}>
            <div className="border-t border-line">
              {DONATION_FAQS.map((faq) => (
                <details key={faq.question} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-5 text-[16px] leading-snug font-medium text-ink outline-none select-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface [&::-webkit-details-marker]:hidden">
                    {faq.question}
                    <Plus
                      aria-hidden="true"
                      className="size-4 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                    />
                  </summary>
                  <p className="max-w-[42rem] pr-8 pb-5 text-[15px] leading-[1.65] text-ink-muted">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
