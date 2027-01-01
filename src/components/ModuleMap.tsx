"use client";

import React from "react";
import { ModuleStep } from "@/data/types";
import { AppleIcon, SnakeMascot } from "./SnakeIcon";
import { Check, Star } from "lucide-react";

export function ModuleMap({
  steps,
  optionalItems,
  completedIds,
  nextStepId,
  onOpenStep,
}: {
  steps: ModuleStep[];
  optionalItems: ModuleStep[];
  completedIds: string[];
  nextStepId?: string;
  onOpenStep: (step: ModuleStep) => void;
}) {
  // Build winding rows of 4 items alternating L->R and R->L
  const cols = 4;
  const rows: ModuleStep[][] = [];
  for (let i = 0; i < steps.length; i += cols) {
    const chunk = steps.slice(i, i + cols);
    const rowIndex = Math.floor(i / cols);
    rows.push(rowIndex % 2 === 1 ? [...chunk].reverse() : chunk);
  }
  // Display from bottom to top like the reference map (START at bottom-left, The goal at top)
  const displayRows = [...rows].reverse();

  return (
    <div className="my-4">
      <div
        className="relative overflow-hidden rounded-2xl px-4 py-7 sm:px-8"
        style={{
          background: "var(--exercise-green-soft)",
          border: "1px solid var(--border)",
        }}
      >
        {/* Goal apple at top */}
        <div className="mb-6 flex items-center justify-center gap-2">
          <AppleIcon className="h-8 w-8" />
          <span
            className="rounded-full px-3 py-0.5 text-[0.78rem] font-bold"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              color: "var(--text)",
            }}
          >
            The goal
          </span>
        </div>

        {/* Optional items star branch */}
        {optionalItems.length > 0 && (
          <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
            {optionalItems.map((opt) => {
              const done = completedIds.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onOpenStep(opt)}
                  className="group flex flex-col items-center gap-1 text-center cursor-pointer"
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full transition-transform group-hover:scale-110"
                    style={{
                      background: done ? "var(--status-klar-bg)" : "var(--bg)",
                      border: `2px solid ${done ? "var(--status-klar-border)" : "#4b6a88"}`,
                      color: done ? "var(--status-klar-text)" : "#4b6a88",
                    }}
                  >
                    {done ? <Check className="h-5 w-5" /> : <Star className="h-4 w-4" />}
                  </div>
                  <span className="max-w-[110px] text-[0.74rem] font-semibold leading-tight">
                    {opt.title}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Winding step rows */}
        <div className="space-y-8">
          {displayRows.map((row, rIdx) => (
            <div key={rIdx} className="relative">
              {/* Dotted connector line behind nodes */}
              <div
                className="pointer-events-none absolute top-6 right-10 left-10 border-t-4 border-dotted"
                style={{ borderColor: "#9ec48e" }}
              />
              <div className="relative grid grid-cols-2 gap-4 sm:grid-cols-4">
                {row.map((step) => {
                  const done = completedIds.includes(step.id);
                  const isNext = step.id === nextStepId;
                  const label =
                    step.kind === "self-check"
                      ? "?"
                      : step.kind === "theory"
                      ? "T"
                      : step.kind === "summary"
                      ? "★"
                      : String(step.number ?? "•");

                  return (
                    <div key={step.id} className="relative flex flex-col items-center text-center">
                      {isNext && (
                        <div className=" -mt-6 mb-1 animate-bounce">
                          <SnakeMascot className="h-7 w-7" />
                        </div>
                      )}
                      {step.number === 1 && !isNext && (
                        <span
                          className="mb-1 text-[0.68rem] font-bold uppercase tracking-wider"
                          style={{ color: "var(--text-muted)" }}
                        >
                          START
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onOpenStep(step)}
                        className="relative flex h-12 w-12 items-center justify-center rounded-full text-[1rem] font-extrabold shadow-sm transition-transform hover:scale-105 cursor-pointer"
                        style={{
                          background: done ? "#116329" : "var(--bg)",
                          color: done ? "#ffffff" : "var(--text)",
                          border: `3px solid ${done ? "#116329" : "var(--brand)"}`,
                          boxShadow: isNext
                            ? "0 0 0 5px rgba(109, 40, 217, 0.18)"
                            : undefined,
                        }}
                      >
                        {done ? <Check className="h-6 w-6" /> : label}
                      </button>
                      <span className="mt-2 max-w-[120px] text-[0.8rem] font-bold leading-tight">
                        {step.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-[0.82rem]">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-4 w-4 rounded-full border-2"
            style={{ borderColor: "var(--brand)", background: "var(--bg)" }}
          />
          Step
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#116329] text-white">
            <Check className="h-3 w-3" />
          </span>
          Done
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="flex h-4 w-4 items-center justify-center rounded-full border-2 text-[0.65rem] font-bold"
            style={{ borderColor: "var(--brand)", color: "var(--brand)" }}
          >
            ?
          </span>
          Self-Check
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Star className="h-4 w-4 text-[#4b6a88]" />
          Optional
        </span>
      </div>
    </div>
  );
}
