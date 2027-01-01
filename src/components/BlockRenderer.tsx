"use client";

import React from "react";
import Link from "next/link";
import { ContentBlock } from "@/data/types";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
import { Checklist } from "./Checklist";
import { OsTabs } from "./OsTabs";
import { ChevronDown, Download, FileText } from "lucide-react";

/** Renders inline `code`, [links](url), **bold**, and *italic* cleanly */
export function InlineText({ text }: { text: string }) {
  const tokenRegex = /(`[^`]+`|\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*)/g;
  const parts = text.split(tokenRegex);

  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
          return <code key={idx}>{part.slice(1, -1)}</code>;
        }
        if (part.startsWith("[") && part.endsWith(")")) {
          const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
          if (match) {
            const [, label, href] = match;
            const isExternal = /^https?:\/\//.test(href);
            const isDownload = href.startsWith("/files/") || href.startsWith("/data/");
            if (isExternal) {
              return (
                <a key={idx} href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                </a>
              );
            }
            if (isDownload) {
              return (
                <a key={idx} href={href} download>
                  {label}
                </a>
              );
            }
            return (
              <Link key={idx} href={href}>
                {label}
              </Link>
            );
          }
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
          return <em key={idx}>{part.slice(1, -1)}</em>;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

export function BlockRenderer({
  blocks,
  accent = "brand",
}: {
  blocks: ContentBlock[];
  accent?: "brand" | "green";
}) {
  return (
    <>
      {blocks.map((block, idx) => {
        switch (block.type) {
          case "p":
            return (
              <p key={idx}>
                <InlineText text={block.text} />
              </p>
            );
          case "h3":
            return (
              <h3 key={idx} id={block.id}>
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={idx}>
                {block.items.map((item, i) => (
                  <li key={i}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={idx}>
                {block.items.map((item, i) => (
                  <li key={i}>
                    <InlineText text={item} />
                  </li>
                ))}
              </ol>
            );
          case "code":
            return (
              <CodeBlock
                key={idx}
                code={block.code}
                language={block.language}
                explain={block.explain}
                accent={accent}
              />
            );
          case "callout":
            return (
              <Callout key={idx} variant={block.variant} title={block.title}>
                {block.paragraphs.map((p, i) => (
                  <p key={i}>
                    <InlineText text={p} />
                  </p>
                ))}
                {block.items && block.items.length > 0 && (
                  <ul>
                    {block.items.map((item, i) => (
                      <li key={i}>
                        <InlineText text={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </Callout>
            );
          case "checklist":
            return (
              <Checklist
                key={idx}
                scopeKey={block.scopeKey}
                items={block.items}
              />
            );
          case "os-tabs":
            return (
              <OsTabs
                key={idx}
                macLinux={
                  <div>
                    {block.macLinux.text && (
                      <p className="mb-2">
                        <InlineText text={block.macLinux.text} />
                      </p>
                    )}
                    {block.macLinux.code && (
                      <CodeBlock
                        code={block.macLinux.code}
                        language={block.macLinux.language ?? "Terminal"}
                        accent={accent}
                      />
                    )}
                  </div>
                }
                windows={
                  <div>
                    {block.windows.text && (
                      <p className="mb-2">
                        <InlineText text={block.windows.text} />
                      </p>
                    )}
                    {block.windows.code && (
                      <CodeBlock
                        code={block.windows.code}
                        language={block.windows.language ?? "Terminal (Git Bash)"}
                        accent={accent}
                      />
                    )}
                  </div>
                }
              />
            );
          case "table":
            return (
              <div key={idx} className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      {block.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>
                            <InlineText text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "details":
            return (
              <details
                key={idx}
                className="group my-4 rounded-[10px] p-3"
                style={{
                  border: "1px dashed var(--border)",
                  background: "var(--bg-elevated)",
                }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-[0.94rem]">
                  <span>{block.summary}</span>
                  <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
                </summary>
                <div className="mt-3 pt-2" style={{ borderTop: "1px solid var(--border)" }}>
                  <BlockRenderer blocks={block.blocks} accent={accent} />
                </div>
              </details>
            );
          case "downloads":
            return (
              <div
                key={idx}
                className="my-5 rounded-[10px] p-4"
                style={{
                  border: "1px solid var(--border)",
                  background: "var(--bg-elevated)",
                }}
              >
                <div
                  className="mb-2.5 text-[0.76rem] font-bold uppercase tracking-wider"
                  style={{ color: "var(--text-muted)" }}
                >
                  {block.title ?? "Download files directly"}
                </div>
                <div className="space-y-2">
                  {block.files.map((file, fIdx) => (
                    <div
                      key={fIdx}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg px-3 py-2"
                      style={{
                        background: "var(--bg)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <FileText
                          className="h-4 w-4 shrink-0"
                          style={{ color: "var(--brand)" }}
                        />
                        <div className="min-w-0">
                          <div className="font-mono text-[0.86rem] font-semibold">
                            {file.label}
                          </div>
                          {file.description && (
                            <div
                              className="text-[0.8rem]"
                              style={{ color: "var(--text-muted)" }}
                            >
                              {file.description}
                            </div>
                          )}
                        </div>
                      </div>
                      <a
                        href={file.href}
                        download
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1 text-[0.8rem] font-semibold no-underline transition-colors hover:opacity-90"
                        style={{
                          background: "var(--brand-soft)",
                          color: "var(--brand)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
