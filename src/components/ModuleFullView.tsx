"use client";

import React from "react";
import Link from "next/link";
import { ModuleData } from "@/data/types";
import { getModuleMeta } from "@/lib/navigation";
import { BlockRenderer } from "./BlockRenderer";
import { SelfCheckQuiz } from "./SelfCheckQuiz";
import { CoursePrevNext } from "./CoursePrevNext";

export function ModuleFullView({ mod }: { mod: ModuleData }) {
  const meta = getModuleMeta(mod.id);

  return (
    <div className="prose">
      <div className="mb-1 text-[0.88rem] font-semibold" style={{ color: "var(--text-muted)" }}>
        Module {mod.id}
      </div>
      <h1>{mod.title}</h1>
      <p className="text-[1.08rem]">{mod.intro}</p>

      {/* IN THIS MODULE jump-card grid */}
      <div
        className="my-6 rounded-[12px] p-4"
        style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
        }}
      >
        <div
          className="mb-3 text-[0.74rem] font-bold uppercase tracking-wider"
          style={{ color: "var(--text-muted)" }}
        >
          In this module
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {mod.steps.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-[0.9rem] font-semibold no-underline transition-colors hover:bg-[var(--hover-tint)]"
              style={{
                background: "var(--bg)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              <span className="font-mono text-[0.8rem]" style={{ color: "var(--brand)" }}>
                {s.number ?? "•"}
              </span>
              <span className="truncate">{s.title}</span>
            </a>
          ))}
        </div>
      </div>

      {/* All Steps */}
      {mod.steps.map((step) => (
        <section key={step.id} id={step.id} className="scroll-mt-20">
          <h2>
            {step.number ? `${step.number}. ${step.title}` : step.title}
          </h2>
          {step.kind === "self-check" ? (
            <>
              <BlockRenderer blocks={step.blocks} />
              <SelfCheckQuiz moduleId={mod.id} questions={mod.quiz} />
            </>
          ) : (
            <BlockRenderer blocks={step.blocks} />
          )}
        </section>
      ))}

      {/* Optional Materials */}
      {mod.optionalItems.length > 0 && (
        <section id="optional-materials" className="mt-10 scroll-mt-20">
          <h2>Optional Materials</h2>
          <div className="space-y-6">
            {mod.optionalItems.map((opt) => (
              <div
                key={opt.id}
                id={opt.id}
                className="rounded-[12px] p-5 scroll-mt-20"
                style={{
                  border: "1.5px dashed var(--border)",
                  background: "var(--bg-elevated)",
                }}
              >
                <div className="mb-1 flex items-center gap-2">
                  <span
                    className="rounded-full px-2 py-0.5 text-[0.7rem] font-bold uppercase tracking-wider"
                    style={{
                      background: "var(--bg)",
                      border: "1px solid var(--border)",
                      color: "var(--text-muted)",
                    }}
                  >
                    Optional {opt.optionalTag ? `• ${opt.optionalTag}` : ""}
                  </span>
                </div>
                <h3 className="mt-1">{opt.title}</h3>
                <BlockRenderer blocks={opt.blocks} />
              </div>
            ))}
          </div>
        </section>
      )}

      {mod.hasExercise !== false && (
        <div
          className="mt-10 flex items-center justify-between rounded-[12px] p-4"
          style={{
            background: "var(--exercise-green-soft)",
            border: "1px solid var(--status-klar-border)",
          }}
        >
          <div>
            <div className="font-bold">Ready to practice?</div>
            <div className="text-[0.9rem]" style={{ color: "var(--text-muted)" }}>
              Try the optional exercises for Module {mod.id}.
            </div>
          </div>
          <Link
            href={`/exercises/${mod.id}`}
            className="rounded-lg px-4 py-2 text-[0.88rem] font-bold text-white no-underline"
            style={{ background: "var(--exercise-green)" }}
          >
            Go to Exercises
          </Link>
        </div>
      )}

      <CoursePrevNext prev={meta?.prev} next={meta?.next} />
    </div>
  );
}
