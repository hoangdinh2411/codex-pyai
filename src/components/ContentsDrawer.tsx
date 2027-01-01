"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

export interface TocItem {
  id: string;
  label: string;
  level?: 2 | 3;
  color?: string;
}

export function ContentsDrawer({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: TocItem[];
}) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open || items.length === 0) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        aria-label="Contents of this page"
        className="fixed z-50 flex flex-col overflow-hidden shadow-xl max-md:inset-x-0 max-md:bottom-0 max-md:max-h-[75vh] max-md:rounded-t-2xl md:right-4 md:top-[calc(var(--bar-height)+0.75rem)] md:max-h-[calc(100vh-var(--bar-height)-2rem)] md:w-[272px] md:rounded-xl"
        style={{
          background: "var(--bg)",
          border: "1px solid var(--border)",
          color: "var(--text)",
        }}
      >
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <span className="text-[0.82rem] font-bold uppercase tracking-wider" style={{ color: "var(--text-muted)" }}>
            Contents
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contents"
            className="rounded-md p-1 hover:bg-[var(--hover-tint)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="overflow-y-auto p-3 space-y-0.5">
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={onClose}
              className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[0.85rem] no-underline transition-colors hover:bg-[var(--hover-tint)]"
              style={{
                paddingLeft: item.level === 3 ? "1.25rem" : "0.625rem",
                color: item.level === 3 ? "var(--text-muted)" : "var(--text)",
                fontWeight: item.level === 3 ? 400 : 600,
              }}
            >
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{
                  background: item.color ?? (item.level === 3 ? "var(--border)" : "var(--brand)"),
                }}
              />
              <span className="truncate">{item.label}</span>
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}
