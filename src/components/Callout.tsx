import React from "react";
import {
  BookOpen,
  Lightbulb,
  AlertTriangle,
  AlertOctagon,
  Bookmark,
  FileCode2,
  Sparkles,
  Video,
} from "lucide-react";

export type CalloutVariant =
  | "note"
  | "tip"
  | "warning"
  | "danger"
  | "term"
  | "example"
  | "ai"
  | "video";

const VARIANT_CONFIG: Record<
  CalloutVariant,
  {
    label: string;
    borderVar: string;
    bgVar: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  note: {
    label: "NOTE",
    borderVar: "var(--callout-note-border)",
    bgVar: "var(--callout-note-bg)",
    Icon: BookOpen,
  },
  tip: {
    label: "TIP",
    borderVar: "var(--callout-tip-border)",
    bgVar: "var(--callout-tip-bg)",
    Icon: Lightbulb,
  },
  warning: {
    label: "WARNING",
    borderVar: "var(--callout-warning-border)",
    bgVar: "var(--callout-warning-bg)",
    Icon: AlertTriangle,
  },
  danger: {
    label: "DANGER",
    borderVar: "var(--callout-danger-border)",
    bgVar: "var(--callout-danger-bg)",
    Icon: AlertOctagon,
  },
  term: {
    label: "TERM",
    borderVar: "var(--callout-term-border)",
    bgVar: "var(--callout-term-bg)",
    Icon: Bookmark,
  },
  example: {
    label: "EXAMPLE",
    borderVar: "var(--callout-example-border)",
    bgVar: "var(--callout-example-bg)",
    Icon: FileCode2,
  },
  ai: {
    label: "AI",
    borderVar: "var(--callout-ai-border)",
    bgVar: "var(--callout-ai-bg)",
    Icon: Sparkles,
  },
  video: {
    label: "VIDEO",
    borderVar: "var(--callout-video-border)",
    bgVar: "var(--callout-video-bg)",
    Icon: Video,
  },
};

export function Callout({
  variant = "note",
  title,
  children,
}: {
  variant?: CalloutVariant;
  title?: string;
  children: React.ReactNode;
}) {
  const cfg = VARIANT_CONFIG[variant];
  const Icon = cfg.Icon;

  return (
    <div
      className="relative my-6 rounded-[10px] px-[1.1rem] pb-[0.95rem] pt-[1.25rem]"
      style={{
        border: `1px solid ${cfg.borderVar}`,
        background: cfg.bgVar,
      }}
    >
      <div
        className="absolute -top-3 left-3.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold tracking-wider uppercase"
        style={{
          background: "var(--bg)",
          border: `1px solid ${cfg.borderVar}`,
          color: "var(--text)",
        }}
      >
        <Icon className="h-3.5 w-3.5" />
        <span>{title ?? cfg.label}</span>
      </div>
      <div className="text-[0.96rem] leading-[1.6] [&>p:last-child]:mb-0 [&>ul:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
