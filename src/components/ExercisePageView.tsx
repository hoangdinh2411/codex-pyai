"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ExerciseData } from "@/data/types";
import { getModuleMeta } from "@/lib/navigation";
import { BlockRenderer } from "./BlockRenderer";
import { CoursePrevNext } from "./CoursePrevNext";
import { ChevronDown, ChevronUp, ArrowLeft } from "lucide-react";

function SolutionToggle({
  label = "Show the solution",
  children,
}: {
  label?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const hideLabel = label.replace(/^Show\b/i, "Hide");

  return (
    <div className="my-4">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[0.82rem] font-semibold transition-colors cursor-pointer"
        style={{
          border: "1.5px solid var(--exercise-green)",
          color: open ? "#ffffff" : "var(--exercise-green)",
          background: open ? "var(--exercise-green)" : "transparent",
        }}
      >
        <span>{open ? hideLabel : label}</span>
        {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
      </button>

      {open && (
        <div
          className="mt-3 rounded-r-[10px] py-3 pl-4 pr-3"
          style={{
            borderLeft: "3px solid var(--exercise-green)",
            background: "var(--exercise-green-soft)",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function ExercisePageView({ ex }: { ex: ExerciseData }) {
  const meta = getModuleMeta(ex.id);

  return (
    <div className="prose prose-exercise">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[0.88rem] font-semibold" style={{ color: "var(--text-muted)" }}>
          Module {ex.id}, {ex.moduleTitle}
        </span>
        <Link
          href={`/modules/${ex.id}`}
          className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold no-underline"
          style={{ color: "var(--accent)" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Module {ex.id}</span>
        </Link>
      </div>

      <h1>Exercises</h1>
      <p className="text-[1.04rem]">{ex.intro}</p>

      {ex.sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-20">
          {/* Short green divider bar above h2 matching reference */}
          <div
            className="mt-12 mb-3 h-1 w-12 rounded-full"
            style={{ background: "var(--exercise-green)" }}
          />
          <h2 className="mt-0">{section.title}</h2>
          {section.intro && <p>{section.intro}</p>}

          {section.tasks.map((task) => (
            <div key={task.number} className="mt-7">
              <h3 id={`task-${task.number}`}>
                Task {task.number}: {task.title}
              </h3>
              <BlockRenderer blocks={task.blocks} accent="green" />
              {task.solutionBlocks && task.solutionBlocks.length > 0 && (
                <SolutionToggle label={task.solutionLabel ?? "Show the solution"}>
                  <BlockRenderer blocks={task.solutionBlocks} accent="green" />
                </SolutionToggle>
              )}
            </div>
          ))}
        </section>
      ))}

      <CoursePrevNext
        prev={{ href: `/modules/${ex.id}`, label: `Module ${ex.id}: ${ex.moduleTitle}` }}
        next={meta?.next}
      />
    </div>
  );
}
