"use client";

import React, { useState } from "react";
import { Check, Copy, Info } from "lucide-react";
import { InlineText } from "./BlockRenderer";

export interface CodeBlockProps {
  code: string;
  language?: string;
  explain?: string[];
  accent?: "brand" | "green";
}

export function CodeBlock({
  code,
  language = "Python",
  explain,
  accent = "brand",
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const [showExplain, setShowExplain] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      className="my-5 overflow-hidden rounded-[10px]"
      style={{
        border: "1px solid var(--border)",
        background: "var(--bg-elevated)",
      }}
    >
      <div
        className="flex items-center justify-between px-3.5 py-1.5 text-[0.78rem] font-semibold"
        style={{
          borderBottom: "1px solid var(--border)",
          color: "var(--text-muted)",
        }}
      >
        <span>{language}</span>
        <div className="flex items-center gap-1.5">
          {explain && explain.length > 0 && (
            <button
              type="button"
              onClick={() => setShowExplain((v) => !v)}
              title="Explain: What each part does"
              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[0.75rem] font-medium transition-colors cursor-pointer"
              style={{
                color:
                  showExplain
                    ? accent === "green"
                      ? "var(--exercise-green)"
                      : "var(--brand)"
                    : "var(--text-muted)",
                background: showExplain ? "var(--hover-tint)" : "transparent",
              }}
            >
              <Info className="h-3.5 w-3.5" />
              <span>Explain</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy the code block"
            className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[0.75rem] font-medium transition-colors hover:bg-[var(--hover-tint)] cursor-pointer"
            style={{ color: "var(--text-muted)" }}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#116329]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <pre
        className="m-0 overflow-x-auto px-[1.1rem] py-4 text-[0.875rem] leading-[1.7]"
        style={{ tabSize: 2, color: "var(--text)" }}
      >
        <code>{code}</code>
      </pre>

      {showExplain && explain && explain.length > 0 && (
        <div
          className="px-4 py-3 text-[0.88rem]"
          style={{
            borderTop: "1px solid var(--border)",
            background: "var(--bg)",
          }}
        >
          <div
            className="mb-1.5 text-[0.75rem] font-bold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            What each part does
          </div>
          <ul className="m-0 list-disc space-y-1 pl-4">
            {explain.map((item, i) => (
              <li key={i}>
                <InlineText text={item} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
