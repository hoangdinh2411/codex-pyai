"use client";

import React from "react";
import { useCourse } from "@/lib/progress";

export interface ChecklistItemData {
  id: string;
  label: string;
}

export function Checklist({
  scopeKey,
  items,
}: {
  scopeKey: string;
  items: ChecklistItemData[];
}) {
  const { isChecklistItemChecked, toggleChecklistItem } = useCourse();

  return (
    <div className="my-4 space-y-2">
      {items.map((item) => {
        const checked = isChecklistItemChecked(scopeKey, item.id);
        return (
          <label
            key={item.id}
            className="flex cursor-pointer items-start gap-3 rounded-[10px] px-3.5 py-2.5 transition-colors"
            style={{
              border: `1px solid ${checked ? "var(--status-klar-border)" : "var(--border)"}`,
              background: checked ? "var(--status-klar-bg)" : "var(--bg-elevated)",
              color: checked ? "var(--status-klar-text)" : "var(--text)",
            }}
          >
            <input
              type="checkbox"
              checked={checked}
              onChange={() => toggleChecklistItem(scopeKey, item.id)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#116329] cursor-pointer"
            />
            <span className="text-[0.95rem] leading-snug">{item.label}</span>
          </label>
        );
      })}
    </div>
  );
}
