"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  CheckCircle2,
  Loader2,
  Maximize2,
  Minus,
  Send,
  ShieldAlert,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { notify } from "@/components/toast";
import { AiMarkdown } from "./AiMarkdown";
import {
  confirmAiAction,
  sendAiChat,
  type AiChatMessage,
  type AiPendingAction,
} from "@/lib/api/ai";
import { useSession } from "@/lib/auth-client";

interface UiMessage extends AiChatMessage {
  id: string;
  pendingAction?: AiPendingAction;
  actionStatus?: "confirmed" | "canceled";
}

const INITIAL_GREETING: UiMessage = {
  id: "greeting",
  role: "assistant",
  content:
    "Hi! Ask me about donor eligibility, preparation, aftercare, finding matching blood requests, or creating/updating requests.\n\nConsult a healthcare professional for personal medical advice.",
};

const QUICK_PILLS = [
  { label: "Eligibility", prompt: "Am I eligible to donate blood?" },
  {
    label: "Find Match",
    prompt: "Show me open pending blood requests matching my blood group.",
  },
  {
    label: "Create Request",
    prompt: "Help me create a new blood donation request.",
  },
];

export function AiChatWidget() {
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [executingId, setExecutingId] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(1);
  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}-${idCounterRef.current}`;
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  // Only accessible to signed-in users (dashboard members), never on /dashboard/ai-assistant
  if (isPending || !session?.user || pathname === "/dashboard/ai-assistant") {
    return null;
  }

  const submitPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;

    const userMsg: UiMessage = {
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
        .filter((m) => m.id !== "greeting")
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
        err instanceof Error ? err.message : "Failed to reach RedThread AI.";
      notify.error(msg);
      setMessages((prev) => [
        ...prev,
        {
          id: nextId("err"),
          role: "assistant",
          content: `Sorry, I encountered an error: ${msg}`,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submitPrompt(input);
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
            content: `Confirmed & completed: ${result.message}`,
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
          content: `Action could not be completed: ${msg}`,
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
          content: "Action canceled. No database changes were made.",
        })
    );
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6 print:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex h-[480px] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-2xl"
          >
            {/* Dark Navy Header */}
            <div className="flex items-center justify-between gap-3 bg-[#0B1120] px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-thread text-white shadow-xs">
                  <Bot className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm leading-tight font-semibold">
                    RedThread AI Assistant
                  </p>
                  <p className="text-[11px] text-slate-300">
                    Blood Donation &amp; App Guide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Link
                  href="/dashboard/ai-assistant"
                  onClick={() => setOpen(false)}
                  title="Open full AI workspace"
                  aria-label="Open full AI workspace"
                  className="inline-flex size-7 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Maximize2 className="size-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  title="Minimize"
                  aria-label="Minimize AI chat"
                  className="inline-flex size-7 items-center justify-center rounded-md text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Minus className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div
              ref={scrollRef}
              className="flex flex-1 flex-col gap-3 overflow-y-auto bg-surface/50 p-3.5"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-2 ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "whitespace-pre-wrap bg-thread text-on-thread shadow-xs"
                        : "border border-line bg-paper text-ink shadow-2xs"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <AiMarkdown content={msg.content} compact />
                    ) : (
                      msg.content
                    )}
                  </div>

                  {msg.pendingAction && !msg.actionStatus && (
                    <div className="w-full max-w-[95%] rounded-xl border border-amber-500/30 bg-paper p-3 shadow-xs">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
                        <ShieldAlert className="size-3.5 shrink-0" />
                        {msg.pendingAction.title}
                      </div>
                      <p className="mt-1 text-[11px] text-ink-muted">
                        {msg.pendingAction.summary}
                      </p>
                      <dl className="mt-2 space-y-1 rounded-lg bg-surface p-2 text-[11px]">
                        {msg.pendingAction.details.map((d) => (
                          <div
                            key={d.label}
                            className="flex justify-between gap-2"
                          >
                            <dt className="text-ink-muted">{d.label}</dt>
                            <dd className="text-right font-medium text-ink">
                              {d.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      <div className="mt-2.5 flex items-center justify-end gap-2">
                        <button
                          type="button"
                          disabled={executingId === msg.id}
                          onClick={() => handleCancelAction(msg.id)}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-line bg-surface px-2.5 text-[11px] font-medium text-ink hover:bg-paper"
                        >
                          <X className="size-3" />
                          Cancel
                        </button>
                        <button
                          type="button"
                          disabled={executingId === msg.id}
                          onClick={() =>
                            handleConfirmAction(msg.id, msg.pendingAction!)
                          }
                          className="inline-flex h-7 items-center gap-1 rounded-md bg-emerald-600 px-3 text-[11px] font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {executingId === msg.id ? (
                            <Loader2 className="size-3 animate-spin" />
                          ) : (
                            <CheckCircle2 className="size-3" />
                          )}
                          Confirm
                        </button>
                      </div>
                    </div>
                  )}

                  {msg.actionStatus && (
                    <span className="text-[11px] font-medium text-ink-muted">
                      {msg.actionStatus === "confirmed"
                        ? "✓ Confirmed & executed"
                        : "✕ Canceled"}
                    </span>
                  )}
                </div>
              ))}

              {sending && (
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <Loader2 className="size-3.5 animate-spin text-thread" />
                  Thinking...
                </div>
              )}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PILLS.map((pill) => (
                    <button
                      key={pill.label}
                      type="button"
                      onClick={() => void submitPrompt(pill.prompt)}
                      className="rounded-full border border-line bg-paper px-2.5 py-1 text-[11px] font-medium text-ink transition-colors hover:border-thread hover:text-thread"
                    >
                      {pill.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={handleFormSubmit}
              className="flex items-center gap-2 border-t border-line bg-paper p-2.5"
            >
              <input
                type="text"
                placeholder="Ask a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={sending}
                className="h-9 flex-1 rounded-lg border border-line bg-surface px-3 text-xs text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-thread text-on-thread transition-colors hover:bg-thread-deep disabled:opacity-50"
              >
                <Send className="size-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Close AI Assistant" : "Open RedThread AI Assistant"}
        className="ml-auto flex h-12 items-center gap-2.5 rounded-full border border-white/15 bg-[#0B1120] px-4 text-sm font-semibold text-white shadow-xl transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-thread text-white">
          <Sparkles className="size-3.5" aria-hidden="true" />
        </span>
        <span className="hidden sm:inline">RedThread AI</span>
      </button>
    </div>
  );
}
