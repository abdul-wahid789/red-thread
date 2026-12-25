"use client";

import ReactMarkdown from "react-markdown";
import rehypeKatex from "rehype-katex";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import "katex/dist/katex.min.css";
import { cn } from "@/lib/utils";

interface AiMarkdownProps {
  content: string;
  compact?: boolean;
}

export function AiMarkdown({ content, compact = false }: AiMarkdownProps) {
  return (
    <div
      className={cn(
        "space-y-2 break-words",
        compact ? "text-xs leading-relaxed" : "text-sm leading-relaxed"
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({ children }) => (
            <h3 className="mt-2 first:mt-0 font-semibold text-ink">
              {children}
            </h3>
          ),
          h2: ({ children }) => (
            <h4 className="mt-2 first:mt-0 font-semibold text-ink">
              {children}
            </h4>
          ),
          h3: ({ children }) => (
            <h5
              className={cn(
                "mt-2 first:mt-0 font-semibold text-ink",
                compact ? "text-xs" : "text-sm"
              )}
            >
              {children}
            </h5>
          ),
          p: ({ children }) => <p className="last:mb-0">{children}</p>,
          ul: ({ children }) => (
            <ul className="list-disc space-y-1 pl-4">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal space-y-1 pl-4">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-semibold text-ink">{children}</strong>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-thread underline underline-offset-2 hover:text-thread-deep"
            >
              {children}
            </a>
          ),
          code: ({ children }) => (
            <code className="rounded bg-surface px-1 py-0.5 font-mono text-[0.88em] text-ink">
              {children}
            </code>
          ),
          blockquote: ({ children }) => (
            <blockquote className="border-l-2 border-thread pl-3 text-ink-muted">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
