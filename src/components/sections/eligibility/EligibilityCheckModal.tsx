"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

interface EligibilityCheckModalProps {
  open: boolean;
  onClose: () => void;
}

interface QuestionItem {
  id: "age" | "weight" | "recovery" | "health";
  label: string;
  hint: string;
  failReason: string;
}

const QUESTIONS: QuestionItem[] = [
  {
    id: "age",
    label: "Are you between 18 and 60 years old?",
    hint: "Standard donor age range in Bangladesh.",
    failReason: "Donors must be between 18 and 60 years old.",
  },
  {
    id: "weight",
    label: "Do you weigh at least 50 kg (110 lbs)?",
    hint: "Ensures safe blood volume collection.",
    failReason: "Minimum donor body weight is 50 kg (110 lbs).",
  },
  {
    id: "recovery",
    label: "Has it been 90+ days since your last donation (or first time)?",
    hint: "90-day recovery window protects your iron levels.",
    failReason: "Wait at least 90 days since your last whole-blood donation.",
  },
  {
    id: "health",
    label: "Are you feeling healthy today with no recent surgery or infection?",
    hint: "Normal temperature, stable hemoglobin, and no active fever.",
    failReason:
      "Wait until you have normal temperature and have recovered from any infection or major surgery.",
  },
];

type Answers = Record<QuestionItem["id"], boolean | null>;

const INITIAL_ANSWERS: Answers = {
  age: null,
  weight: null,
  recovery: null,
  health: null,
};

export function EligibilityCheckModal({
  open,
  onClose,
}: EligibilityCheckModalProps) {
  const [answers, setAnswers] = useState<Answers>(INITIAL_ANSWERS);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const allAnswered = QUESTIONS.every((q) => answers[q.id] !== null);
  const failedItems = QUESTIONS.filter((q) => answers[q.id] === false);
  const isEligible = allAnswered && failedItems.length === 0;

  const handleSelect = (id: QuestionItem["id"], value: boolean) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setSubmitted(false);
  };

  const handleCheck = () => {
    if (!allAnswered) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="eligibility-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-line bg-paper p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-thread">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wider uppercase">
                    Donor Safety Check
                  </span>
                </div>
                <h3
                  id="eligibility-modal-title"
                  className="text-xl font-semibold tracking-[-0.02em] text-ink"
                >
                  Check My Eligibility
                </h3>
                <p className="text-xs leading-relaxed text-ink-muted">
                  Answer 4 quick questions to see if you can donate blood today.
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={onClose}
                aria-label="Close eligibility check"
                className="shrink-0 text-ink-muted hover:text-ink"
              >
                <X className="size-4" />
              </Button>
            </div>

            <Separator className="my-4" />

            <div className="flex flex-col gap-3">
              {QUESTIONS.map((q, index) => {
                const current = answers[q.id];
                return (
                  <div
                    key={q.id}
                    className="flex flex-col gap-2.5 rounded-lg border border-line bg-surface p-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-col gap-0.5">
                      <p className="text-sm font-medium text-ink">
                        <span className="mr-1.5 font-mono text-xs text-ink-muted">
                          0{index + 1}.
                        </span>
                        {q.label}
                      </p>
                      <p className="text-xs text-ink-muted">{q.hint}</p>
                    </div>
                    <div
                      className="flex shrink-0 items-center gap-1.5 self-start sm:self-center"
                      role="group"
                      aria-label={q.label}
                    >
                      <Button
                        type="button"
                        size="sm"
                        variant={current === true ? "default" : "outline"}
                        aria-pressed={current === true}
                        onClick={() => handleSelect(q.id, true)}
                        className={cn(
                          "h-8 px-3 text-xs",
                          current === true &&
                            "bg-success text-white hover:bg-success/90 border-success"
                        )}
                      >
                        Yes
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant={current === false ? "default" : "outline"}
                        aria-pressed={current === false}
                        onClick={() => handleSelect(q.id, false)}
                        className={cn(
                          "h-8 px-3 text-xs",
                          current === false &&
                            "bg-thread text-white hover:bg-thread-deep border-thread"
                        )}
                      >
                        No
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "mt-4 rounded-lg border p-4",
                  isEligible
                    ? "border-success/40 bg-success/10"
                    : "border-thread/40 bg-thread-soft"
                )}
              >
                {isEligible ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-ink">
                            You are eligible to donate!
                          </p>
                          <Badge
                            variant="outline"
                            className="border-success/40 bg-success/15 text-success"
                          >
                            Cleared
                          </Badge>
                        </div>
                        <p className="text-xs leading-relaxed text-ink-muted">
                          You meet all baseline safety criteria. Register as a
                          verified donor or respond to an urgent blood request.
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Link
                        href="/register"
                        onClick={onClose}
                        className={buttonVariants({ size: "sm" })}
                      >
                        Join as Donor
                        <ArrowRight className="size-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/blood-requests"
                        onClick={onClose}
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                        })}
                      >
                        View Open Requests
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 size-5 shrink-0 text-thread"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-1">
                        <p className="text-sm font-semibold text-ink">
                          Not eligible to donate right now
                        </p>
                        <ul className="list-disc space-y-1 pl-4 text-xs text-ink-muted">
                          {failedItems.map((item) => (
                            <li key={item.id}>{item.failReason}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Link
                        href="/funding"
                        onClick={onClose}
                        className={buttonVariants({
                          variant: "outline",
                          size: "sm",
                        })}
                      >
                        <HeartHandshake
                          className="size-3.5 text-thread"
                          aria-hidden="true"
                        />
                        Support via Funding
                      </Link>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="gap-1.5 text-xs text-ink-muted"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                Reset
              </Button>
              <Button
                type="button"
                size="default"
                disabled={!allAnswered}
                onClick={handleCheck}
              >
                Check Result
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
