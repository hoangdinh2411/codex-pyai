"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ModuleData, ModuleStep } from "@/data/types";
import { useCourse } from "@/lib/progress";
import { getModuleMeta } from "@/lib/navigation";
import { BlockRenderer } from "./BlockRenderer";
import { SelfCheckQuiz } from "./SelfCheckQuiz";
import { ModuleMap } from "./ModuleMap";
import { CoursePrevNext } from "./CoursePrevNext";
import {
  Check,
  List,
  Map as MapIcon,
  RotateCcw,
  Star,
  X,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export function ModuleGuideView({ mod }: { mod: ModuleData }) {
  const {
    state,
    setGuideViewMode,
    toggleStepComplete,
    setStepComplete,
    isStepComplete,
    resetModuleProgress,
  } = useCourse();

  const [activeStep, setActiveStep] = useState<ModuleStep | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const meta = getModuleMeta(mod.id);
  const completedIds = state.completedSteps[mod.id] ?? [];
  const mainDoneCount = mod.steps.filter((s) => completedIds.includes(s.id)).length;
  const optDoneCount = mod.optionalItems.filter((s) => completedIds.includes(s.id)).length;
  const nextStep = mod.steps.find((s) => !completedIds.includes(s.id));

  const modQuiz = state.quizAnswers[mod.id] ?? {};
  const quizRightCount = Object.values(modQuiz).filter((a) => a.correct).length;

  const progressPct =
    mod.steps.length > 0 ? Math.round((mainDoneCount / mod.steps.length) * 100) : 0;

  useEffect(() => {
    if (!confirmReset) return;
    const t = setTimeout(() => setConfirmReset(false), 3500);
    return () => clearTimeout(t);
  }, [confirmReset]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeStep) {
        setActiveStep(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeStep]);

  const allItems = [...mod.steps, ...mod.optionalItems];
  const activeIdx = activeStep ? allItems.findIndex((s) => s.id === activeStep.id) : -1;

  const handleOpenStep = (step: ModuleStep) => {
    setActiveStep(step);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${step.id}`);
    }
  };

  const handleCloseStep = () => {
    setActiveStep(null);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <div className="prose">
      {/* Sticky module progress bar */}
      <div
        className="sticky top-[var(--bar-height)] z-10 -mx-2 mb-6 px-2 py-2.5 backdrop-blur-sm"
        style={{
          background: "var(--bg)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[0.9rem] font-bold">
            <span style={{ color: "var(--text-muted)" }}>{mod.id}</span>
            <span>{mod.title}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[0.78rem] font-semibold" style={{ color: "var(--text-muted)" }}>
              {mainDoneCount} / {mod.steps.length}
            </span>
            <button
              type="button"
              onClick={() => {
                if (!confirmReset) {
                  setConfirmReset(true);
                } else {
                  resetModuleProgress(mod.id);
                  setConfirmReset(false);
                }
              }}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[0.76rem] font-semibold transition-colors hover:bg-[var(--hover-tint)] cursor-pointer"
              style={{
                border: `1px solid ${confirmReset ? "var(--callout-danger-border)" : "var(--border)"}`,
                color: confirmReset ? "#e5534b" : "var(--text-muted)",
                background: confirmReset ? "var(--callout-danger-bg)" : "transparent",
              }}
            >
              <RotateCcw className="h-3 w-3" />
              <span>{confirmReset ? "Sure? Click again" : "Start Over"}</span>
            </button>
          </div>
        </div>
        <div
          className="mt-2 h-1 w-full overflow-hidden rounded-full"
          style={{ background: "var(--border)" }}
        >
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${progressPct}%`,
              background: "var(--status-klar-border)",
            }}
          />
        </div>
      </div>

      {/* Header */}
      <div className="mb-1 text-[0.88rem] font-semibold" style={{ color: "var(--text-muted)" }}>
        Module {mod.id}
      </div>
      <h1>{mod.title}</h1>
      <p className="text-[1.06rem]">{mod.intro}</p>

      {/* Learning Objectives */}
      {mod.objectives.length > 0 && (
        <div
          className="my-5 rounded-[10px] p-4"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
          }}
        >
          <div
            className="mb-2 text-[0.75rem] font-bold uppercase tracking-wider"
            style={{ color: "var(--text-muted)" }}
          >
            Learning objectives
          </div>
          <ul className="m-0 space-y-1 pl-5 text-[0.94rem]">
            {mod.objectives.map((obj, i) => (
              <li key={i}>{obj}</li>
            ))}
          </ul>
        </div>
      )}

      {/* List / Map toggle */}
      <div className="mt-6 mb-3 flex items-center justify-between">
        <span
          className="text-[0.78rem] font-bold uppercase tracking-wider"
          style={{ color: "var(--text-muted)" }}
        >
          Show as
        </span>
        <div
          role="group"
          aria-label="Show as"
          className="inline-flex rounded-full p-0.5"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
          }}
        >
          <button
            type="button"
            onClick={() => setGuideViewMode("list")}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.82rem] font-semibold transition-colors cursor-pointer"
            style={{
              background: state.guideViewMode === "list" ? "var(--sidebar-active-bg)" : "transparent",
              color: state.guideViewMode === "list" ? "var(--sidebar-active-text)" : "var(--text-muted)",
            }}
          >
            <List className="h-3.5 w-3.5" />
            <span>List</span>
          </button>
          <button
            type="button"
            onClick={() => setGuideViewMode("map")}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.82rem] font-semibold transition-colors cursor-pointer"
            style={{
              background: state.guideViewMode === "map" ? "var(--sidebar-active-bg)" : "transparent",
              color: state.guideViewMode === "map" ? "var(--sidebar-active-text)" : "var(--text-muted)",
            }}
          >
            <MapIcon className="h-3.5 w-3.5" />
            <span>Map</span>
          </button>
        </div>
      </div>

      {state.guideViewMode === "map" ? (
        <ModuleMap
          steps={mod.steps}
          optionalItems={mod.optionalItems}
          completedIds={completedIds}
          nextStepId={nextStep?.id}
          onOpenStep={handleOpenStep}
        />
      ) : (
        <div className="space-y-5">
          {/* STEPS card */}
          <div
            className="overflow-hidden rounded-[12px]"
            style={{
              border: "1px solid var(--border)",
              background: "var(--bg)",
            }}
          >
            <div
              className="flex items-center justify-between px-4 py-2.5 text-[0.76rem] font-bold uppercase tracking-wider"
              style={{
                background: "var(--bg-elevated)",
                borderBottom: "1px solid var(--border)",
                color: "var(--text-muted)",
              }}
            >
              <span>STEPS</span>
              <span>
                {mainDoneCount} of {mod.steps.length}
              </span>
            </div>
            <div className="divide-y" style={{ borderColor: "var(--border)" }}>
              {mod.steps.map((step) => {
                const done = isStepComplete(mod.id, step.id);
                const isNext = nextStep?.id === step.id;
                const badgeText =
                  step.kind === "self-check" && mod.quiz.length > 0
                    ? `${quizRightCount} of ${mod.quiz.length}`
                    : step.badge;

                return (
                  <div
                    key={step.id}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--hover-tint)]"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <button
                        type="button"
                        aria-label={`Done: ${step.title}`}
                        onClick={() => toggleStepComplete(mod.id, step.id)}
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer"
                        style={{
                          background: done ? "#116329" : "transparent",
                          border: `2px solid ${done ? "#116329" : "var(--border)"}`,
                          color: "#ffffff",
                        }}
                      >
                        {done && <Check className="h-3.5 w-3.5" />}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleOpenStep(step)}
                        className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
                      >
                        <span
                          className="w-5 shrink-0 text-center font-mono text-[0.82rem] font-bold"
                          style={{ color: "var(--text-muted)" }}
                        >
                          {step.kind === "self-check"
                            ? "?"
                            : step.kind === "theory"
                            ? "T"
                            : step.kind === "summary"
                            ? "★"
                            : step.number}
                        </span>
                        <span
                          className={`truncate text-[0.95rem] font-semibold ${
                            done ? "line-through opacity-65" : ""
                          }`}
                        >
                          {step.title}
                        </span>
                      </button>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {isNext && (
                        <span
                          className="rounded-full px-2 py-0.5 text-[0.72rem] font-bold"
                          style={{
                            background: "var(--brand-soft)",
                            color: "var(--brand)",
                          }}
                        >
                          next
                        </span>
                      )}
                      {badgeText && (
                        <span
                          className="rounded-full px-2 py-0.5 text-[0.72rem] font-semibold"
                          style={{
                            background: "var(--bg-elevated)",
                            color: "var(--text-muted)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          {badgeText}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* OPTIONAL card */}
          {mod.optionalItems.length > 0 && (
            <div
              className="overflow-hidden rounded-[12px]"
              style={{
                border: "1px solid var(--border)",
                background: "var(--bg)",
              }}
            >
              <div
                className="flex items-center justify-between px-4 py-2.5 text-[0.76rem] font-bold uppercase tracking-wider"
                style={{
                  background: "var(--bg-elevated)",
                  borderBottom: "1px solid var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-3.5 w-3.5" />
                  <span>OPTIONAL</span>
                </span>
                <span>
                  {optDoneCount} of {mod.optionalItems.length}
                </span>
              </div>
              <div className="divide-y" style={{ borderColor: "var(--border)" }}>
                {mod.optionalItems.map((item) => {
                  const done = isStepComplete(mod.id, item.id);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--hover-tint)]"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <button
                          type="button"
                          aria-label={`Done: ${item.title}`}
                          onClick={() => toggleStepComplete(mod.id, item.id)}
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors cursor-pointer"
                          style={{
                            background: done ? "#116329" : "transparent",
                            border: `2px solid ${done ? "#116329" : "var(--border)"}`,
                            color: "#ffffff",
                          }}
                        >
                          {done && <Check className="h-3.5 w-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenStep(item)}
                          className={`truncate text-left text-[0.95rem] font-semibold cursor-pointer ${
                            done ? "line-through opacity-65" : ""
                          }`}
                        >
                          {item.title}
                        </button>
                      </div>
                      {item.optionalTag && (
                        <span
                          className="shrink-0 rounded-full px-2 py-0.5 text-[0.72rem] font-medium"
                          style={{
                            background: "var(--bg-elevated)",
                            color: "var(--text-muted)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          {item.optionalTag}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Module Resources Table */}
      <h2 id="resources">Resources</h2>
      <div className="mb-3">
        <span
          className="rounded-full px-2.5 py-0.5 text-[0.74rem] font-semibold"
          style={{
            background: "var(--bg-elevated)",
            border: "1px solid var(--border)",
            color: "var(--text-muted)",
          }}
        >
          Optional
        </span>
      </div>
      <table>
        <thead>
          <tr>
            <th>Page</th>
            <th>What it has for the module</th>
          </tr>
        </thead>
        <tbody>
          {mod.hasExercise !== false && (
            <tr>
              <td>
                <Link href={`/exercises/${mod.id}`}>Exercises</Link>
              </td>
              <td>Small tasks to practice what this module covers, with expandable solutions.</td>
            </tr>
          )}
          <tr>
            <td>
              <Link href={`/modules/${mod.id}/full`}>Full page</Link>
            </td>
            <td>Everything in this module on one scrollable page for continuous reading.</td>
          </tr>
          <tr>
            <td>
              <Link href="/resources/problems">Problems and Fixes</Link>
            </td>
            <td>Common setup, Python, Git, and package errors and how to solve them.</td>
          </tr>
        </tbody>
      </table>

      <CoursePrevNext prev={meta?.prev} next={meta?.next} />

      {/* Step Reader Dialog */}
      {activeStep && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStep.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-0 sm:p-4"
        >
          <div
            className="flex h-full w-full max-w-[820px] flex-col overflow-hidden sm:h-[90vh] sm:rounded-2xl shadow-2xl"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border)",
              color: "var(--text)",
            }}
          >
            {/* Dialog Header */}
            <div
              className="flex items-center justify-between gap-3 px-4 py-3"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="hidden sm:flex items-center gap-1">
                  {mod.steps.map((s) => {
                    const done = isStepComplete(mod.id, s.id);
                    const isCurr = s.id === activeStep.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        title={s.title}
                        onClick={() => handleOpenStep(s)}
                        className="h-2.5 w-2.5 rounded-full cursor-pointer"
                        style={{
                          background: done
                            ? "#116329"
                            : isCurr
                            ? "var(--brand)"
                            : "var(--border)",
                          transform: isCurr ? "scale(1.3)" : "scale(1)",
                        }}
                      />
                    );
                  })}
                </div>
                <span className="text-[0.82rem] font-semibold" style={{ color: "var(--text-muted)" }}>
                  {activeStep.kind === "optional"
                    ? "Optional"
                    : activeStep.number
                    ? `Step ${activeStep.number}`
                    : activeStep.title}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/modules/${mod.id}/full#${activeStep.id}`}
                  className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[0.8rem] font-semibold no-underline hover:bg-[var(--hover-tint)]"
                  style={{ color: "var(--text-muted)" }}
                >
                  <span>Full page</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={handleCloseStep}
                  aria-label="Close"
                  className="rounded-md p-1.5 hover:bg-[var(--hover-tint)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Dialog Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8">
              <div className="mb-2 flex items-center gap-2">
                <span
                  className="rounded-full px-2.5 py-0.5 text-[0.72rem] font-bold uppercase tracking-wider"
                  style={{
                    background: "var(--brand-soft)",
                    color: "var(--brand)",
                  }}
                >
                  {activeStep.kind === "optional" ? "OPTIONAL" : "STEP"}
                </span>
              </div>
              <h2 className="mt-1 mb-4 text-[1.7rem] font-extrabold">{activeStep.title}</h2>

              {activeStep.kind === "self-check" ? (
                <>
                  <BlockRenderer blocks={activeStep.blocks} />
                  <SelfCheckQuiz moduleId={mod.id} questions={mod.quiz} />
                </>
              ) : (
                <BlockRenderer blocks={activeStep.blocks} />
              )}
            </div>

            {/* Dialog Sticky Footer */}
            <div
              className="flex items-center justify-between gap-2 px-4 py-3"
              style={{
                borderTop: "1px solid var(--border)",
                background: "var(--bg-elevated)",
              }}
            >
              <button
                type="button"
                disabled={activeIdx <= 0}
                onClick={() => {
                  if (activeIdx > 0) handleOpenStep(allItems[activeIdx - 1]);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.86rem] font-semibold disabled:opacity-40 hover:bg-[var(--hover-tint)] cursor-pointer disabled:cursor-default"
                style={{ border: "1px solid var(--border)", background: "var(--bg)" }}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const wasDone = isStepComplete(mod.id, activeStep.id);
                  setStepComplete(mod.id, activeStep.id, !wasDone);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-[0.86rem] font-bold transition-colors cursor-pointer"
                style={{
                  background: isStepComplete(mod.id, activeStep.id)
                    ? "#116329"
                    : "var(--brand)",
                  color: "#ffffff",
                }}
              >
                <Check className="h-4 w-4" />
                <span>
                  {isStepComplete(mod.id, activeStep.id) ? "Completed" : "Done"}
                </span>
              </button>

              <button
                type="button"
                disabled={activeIdx >= allItems.length - 1}
                onClick={() => {
                  if (activeIdx < allItems.length - 1) handleOpenStep(allItems[activeIdx + 1]);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.86rem] font-semibold disabled:opacity-40 hover:bg-[var(--hover-tint)] cursor-pointer disabled:cursor-default"
                style={{ border: "1px solid var(--border)", background: "var(--bg)" }}
              >
                <span>Next</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
