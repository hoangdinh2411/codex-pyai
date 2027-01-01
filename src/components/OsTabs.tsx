"use client";

import React from "react";
import { useCourse } from "@/lib/progress";

export function OsTabs({
  macLinux,
  windows,
}: {
  macLinux: React.ReactNode;
  windows: React.ReactNode;
}) {
  const { state, setOsMode } = useCourse();
  const os = state.osMode;

  return (
    <div
      className="my-5 rounded-[10px] p-4"
      style={{
        border: "1px solid var(--border)",
        background: "var(--bg-elevated)",
      }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="text-[0.78rem] font-bold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            Your system
          </span>
          <div
            className="inline-flex rounded-full p-0.5"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
            }}
            role="tablist"
            aria-label="Your system"
          >
            <button
              type="button"
              role="tab"
              aria-selected={os === "mac-linux"}
              onClick={() => setOsMode("mac-linux")}
              className="rounded-full px-3 py-1 text-[0.82rem] font-semibold transition-colors cursor-pointer"
              style={{
                background: os === "mac-linux" ? "var(--brand-soft)" : "transparent",
                color: os === "mac-linux" ? "var(--brand)" : "var(--text-muted)",
              }}
            >
              Mac and Linux
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={os === "windows"}
              onClick={() => setOsMode("windows")}
              className="rounded-full px-3 py-1 text-[0.82rem] font-semibold transition-colors cursor-pointer"
              style={{
                background: os === "windows" ? "var(--brand-soft)" : "transparent",
                color: os === "windows" ? "var(--brand)" : "var(--text-muted)",
              }}
            >
              Windows (Git Bash)
            </button>
          </div>
        </div>
        <span className="text-[0.76rem]" style={{ color: "var(--text-muted)" }}>
          The choice holds on every page
        </span>
      </div>
      <div>{os === "mac-linux" ? macLinux : windows}</div>
    </div>
  );
}
