"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  Loader2,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { notify } from "@/components/toast";
import { AiMarkdown } from "@/components/ai/AiMarkdown";
import {
  confirmAiAction,
  sendAiChat,
  type AiChatMessage,
  type AiPendingAction,
} from "@/lib/api/ai";
import { useSession } from "@/lib/auth-client";

interface WorkspaceMessage extends AiChatMessage {
  id: string;
  pendingAction?: AiPendingAction;
  actionStatus?: "confirmed" | "canceled";
}

const WELCOME_MESSAGE: WorkspaceMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hello! I am the RedThread AI Assistant. I can help you with blood donation eligibility, preparation, aftercare, finding matching requests or donors, and creating or managing blood requests (with your confirmation).\n\nNote: For personal medical questions or health conditions, please consult a qualified healthcare professional.",
};

const QUICK_QUESTIONS = [
  "Am I eligible to donate blood?",
  "How should I prepare before donating blood, and what happens afterward?",
  "Find pending blood requests matching my blood group",
  "Help me create a new blood donation request",
  "Show my active donation requests",
  "Blood group compatibility guide",
];

export default function DashboardAiAssistantPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const initials = (user?.name ?? "U")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const [messages, setMessages] = useState<WorkspaceMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [executingId, setExecutingId] = useState<string | null>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(1);
  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}-${idCounterRef.current}`;
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || sending) return;

    const userMsg: WorkspaceMessage = {
      id: nextId("u"),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setSending(true);

    try {
      const apiMessages: AiChatMessage[] = nextMessages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await sendAiChat(apiMessages);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("a"),
          role: "assistant",
          content: res.reply,
          pendingAction: res.pendingAction,
        },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Unable to reach RedThread AI.";
      notify.error(msg);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("err"),
          role: "assistant",
          content: `Error: ${msg}`,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  const handleConfirmAction = async (msgId: string, action: AiPendingAction) => {
    setExecutingId(msgId);
    try {
      const result = await confirmAiAction(action.tool, action.payload);
      notify.success(result.message);
      setMessages((prev) =>
        prev
          .map((m) =>
            m.id === msgId ? { ...m, actionStatus: "confirmed" as const } : m
          )
          .concat({
            id: nextId("done"),
            role: "assistant",
            content: `Confirmed & executed: ${result.message}`,
          })
      );
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Failed to execute action.";
      notify.error(msg);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("fail"),
          role: "assistant",
          content: `Action failed: ${msg}`,
        },
      ]);
    } finally {
      setExecutingId(null);
    }
  };

  const handleCancelAction = (msgId: string) => {
    setMessages((prev) =>
      prev
        .map((m) =>
          m.id === msgId ? { ...m, actionStatus: "canceled" as const } : m
        )
        .concat({
          id: nextId("cancel"),
          role: "assistant",
          content: "Action canceled. No changes were written to the database.",
        })
    );
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Top Banner */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0B1120] p-6 text-white sm:p-7"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_90%_at_90%_15%,rgba(185,28,28,0.48),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-red-200 uppercase">
              <Sparkles className="size-3.5" aria-hidden="true" />
              AI-Powered Blood Donation Assistant
            </span>
            <h1 className="mt-3 text-2xl font-semibold tracking-[-0.025em] sm:text-3xl">
              Ask RedThread AI About Blood Donation &amp; App Workflows
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Get instant answers on eligibility, preparation, aftercare, donor
              matching, and guided request actions with confirmation.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-slate-200 sm:self-center">
            <span className="size-2 rounded-full bg-emerald-400" />
            Educational &amp; Dispatch · 24/7
          </span>
        </div>
      </motion.section>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Sidebar Cards */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 size-4 shrink-0 text-amber-700 dark:text-amber-300"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-xs font-semibold text-ink">
                  Medical Advice Notice
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  RedThread AI provides general educational information and
                  platform workflow assistance. Always consult a qualified
                  healthcare professional for personal medical advice.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-paper p-4">
            <h2 className="text-sm font-semibold text-ink">Quick Questions</h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Tap any topic to ask the assistant immediately
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendPrompt(q)}
                  className="flex items-center justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2.5 text-left text-xs font-medium text-ink transition-colors hover:border-thread hover:text-thread"
                >
                  <span>{q}</span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-ink-muted" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-line bg-paper p-4">
            <h2 className="text-sm font-semibold text-ink">
              Need Immediate Action?
            </h2>
            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/blood-requests"
                className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink hover:border-ink"
              >
                Browse Pending Requests
                <ChevronRight className="size-3.5 text-ink-muted" />
              </Link>
              <Link
                href="/search"
                className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink hover:border-ink"
              >
                Search Donors by District
                <ChevronRight className="size-3.5 text-ink-muted" />
              </Link>
              <Link
                href="/dashboard/funding"
                className="flex items-center justify-between rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink hover:border-ink"
              >
                Support Cold-Chain Funding
                <ChevronRight className="size-3.5 text-ink-muted" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right Chat Panel */}
        <div className="flex h-[620px] flex-col overflow-hidden rounded-xl border border-line bg-paper lg:col-span-8">
          <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-thread/30 bg-thread-soft text-thread">
                <Bot className="size-4" aria-hidden="true" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold text-ink">
                    RedThread AI Assistant
                  </p>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-ink-muted">
                  Eligibility · Matching · Request Creation · Role-Aware Actions
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMessages([WELCOME_MESSAGE])}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink hover:border-ink"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              New Chat
            </button>
          </div>

          <div className="flex flex-1 flex-col gap-4 overflow-y-auto bg-surface/40 p-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-thread/30 bg-thread-soft text-thread">
                    <Bot className="size-4" aria-hidden="true" />
                  </span>
                )}

                <div className="flex max-w-[82%] flex-col gap-2">
                  <div
                    className={`rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "whitespace-pre-wrap bg-thread text-on-thread shadow-xs"
                        : "border border-line bg-paper text-ink"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <AiMarkdown content={msg.content} />
                    ) : (
                      msg.content
                    )}
                  </div>

                  {msg.pendingAction && !msg.actionStatus && (
                    <div className="rounded-xl border border-amber-500/35 bg-paper p-4 shadow-xs">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-300">
                        <ShieldAlert className="size-4 shrink-0" />
                        {msg.pendingAction.title}
                      </div>
                      <p className="mt-1 text-xs text-ink-muted">
                        {msg.pendingAction.summary}
                      </p>
                      <dl className="mt-3 space-y-1.5 rounded-lg bg-surface p-3 text-xs">
                        {msg.pendingAction.details.map((d) => (
                          <div
                            key={d.label}
                            className="flex justify-between gap-3"
                          >
                            <dt className="text-ink-muted">{d.label}</dt>
                            <dd className="text-right font-medium text-ink">
                              {d.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-3 flex items-center justify-end gap-2">
                        <button
                          type="button"
                          disabled={executingId === msg.id}
                          onClick={() => handleCancelAction(msg.id)}
                          className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink hover:bg-paper"
                        >
                          <X className="size-3.5" />
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={executingId === msg.id}
                          onClick={() =>
                            handleConfirmAction(msg.id, msg.pendingAction!)
                          }
                          className="inline-flex h-8 items-center gap-1.5 rounded-md bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {executingId === msg.id ? (
                            <Loader2 className="size-3.5 animate-spin" />
                          ) : (
                            <CheckCircle2 className="size-3.5" />
                          )}
                          Confirm &amp; Execute
                        </button>
                      </div>
                    </div>
                  )}

                  {msg.actionStatus && (
                    <span className="text-xs font-medium text-ink-muted">
                      {msg.actionStatus === "confirmed"
                        ? "✓ Confirmed & executed"
                        : "✕ Canceled"}
                    </span>
                  )}
                </div>

                {msg.role === "user" && (
                  <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0B1120] text-xs font-semibold text-white">
                    {initials}
                  </span>
                )}
              </div>
            ))}

            {sending && (
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <Loader2 className="size-4 animate-spin text-thread" />
                RedThread AI is thinking...
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-line bg-paper p-4"
          >
            <div className="flex items-center gap-2.5">
              <input
                type="text"
                placeholder="Ask about eligibility, find matching requests, or create a request..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={sending}
                className="h-10 flex-1 rounded-lg border border-line bg-surface px-3.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-thread px-4 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep disabled:opacity-50"
              >
                <Send className="size-4" aria-hidden="true" />
                Send
              </button>
            </div>
            <p className="mt-2 text-[11px] text-ink-muted">
              AI responses include general guidance; consult a doctor for
              personal medical advice. Database changes always require your
              confirmation.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
