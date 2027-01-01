"use client";

import React, { useState } from "react";
import { QuizQuestion } from "@/data/types";
import { useCourse } from "@/lib/progress";
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from "lucide-react";
import { InlineText } from "./BlockRenderer";

export function SelfCheckQuiz({
  moduleId,
  questions,
}: {
  moduleId: string;
  questions: QuizQuestion[];
}) {
  const { state, recordQuizAnswer } = useCourse();
  const [currentIdx, setCurrentIdx] = useState(0);

  if (!questions || questions.length === 0) return null;

  const modQuiz = state.quizAnswers[moduleId] ?? {};
  const correctCount = Object.values(modQuiz).filter((a) => a.correct).length;
  const q = questions[currentIdx];
  const answerState = modQuiz[currentIdx];

  return (
    <div
      className="my-4 rounded-[12px] p-4 sm:p-5"
      style={{
        border: "1px solid var(--border)",
        background: "var(--bg-elevated)",
      }}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span
          className="text-[0.8rem] font-bold uppercase tracking-wider"
          style={{ color: "var(--text-muted)" }}
        >
          Question {currentIdx + 1} of {questions.length}
        </span>
        <span
          className="rounded-full px-2.5 py-0.5 text-[0.78rem] font-semibold"
          style={{
            background: correctCount === questions.length ? "var(--status-klar-bg)" : "var(--bg)",
            color: correctCount === questions.length ? "var(--status-klar-text)" : "var(--text-muted)",
            border: "1px solid var(--border)",
          }}
        >
          {correctCount} of {questions.length} right.
        </span>
      </div>

      <p className="mb-4 text-[1.02rem] font-semibold leading-snug">
        <InlineText text={q.question} />
      </p>

      <div className="space-y-2">
        {q.options.map((opt) => {
          const isSelected = answerState?.selected === opt.key;
          const isCorrectChoice = opt.key === q.correct;
          const showRight = isSelected && answerState?.correct;
          const showWrong = isSelected && !answerState?.correct;

          return (
            <button
              key={opt.key}
              type="button"
              onClick={() =>
                recordQuizAnswer(moduleId, currentIdx, opt.key, isCorrectChoice)
              }
              className="flex w-full items-start gap-3 rounded-[10px] px-3.5 py-2.5 text-left text-[0.94rem] transition-colors cursor-pointer"
              style={{
                background: showRight
                  ? "var(--status-klar-bg)"
                  : showWrong
                  ? "var(--callout-danger-bg)"
                  : "var(--bg)",
                border: `1.5px solid ${
                  showRight
                    ? "var(--status-klar-border)"
                    : showWrong
                    ? "var(--callout-danger-border)"
                    : "var(--border)"
                }`,
                color: showRight ? "var(--status-klar-text)" : "var(--text)",
              }}
            >
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.78rem] font-bold"
                style={{
                  background: isSelected ? "var(--brand)" : "var(--bg-elevated)",
                  color: isSelected ? "#ffffff" : "var(--text-muted)",
                  border: "1px solid var(--border)",
                }}
              >
                {opt.key}
              </span>
              <span className="flex-1">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {answerState && (
        <div
          className="mt-4 flex items-start gap-2.5 rounded-[10px] px-3.5 py-3 text-[0.9rem]"
          style={{
            background: answerState.correct
              ? "var(--status-klar-bg)"
              : "var(--callout-danger-bg)",
            border: `1px solid ${
              answerState.correct
                ? "var(--status-klar-border)"
                : "var(--callout-danger-border)"
            }`,
            color: answerState.correct ? "var(--status-klar-text)" : "var(--text)",
          }}
        >
          {answerState.correct ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          ) : (
            <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e5534b]" />
          )}
          <div>
            {answerState.correct ? (
              <>
                <div className="font-bold">
                  Right: {q.correct}.{" "}
                  {q.options.find((o) => o.key === q.correct)?.text}
                </div>
                <p className="mt-1 mb-0 opacity-90">
                  <InlineText text={q.explanation} />
                </p>
              </>
            ) : (
              <div className="font-semibold">
                Not this one. Try another option.
              </div>
            )}
          </div>
        </div>
      )}

      <div
        className="mt-4 flex items-center justify-between pt-3"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <button
          type="button"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.85rem] font-semibold disabled:opacity-40 hover:bg-[var(--hover-tint)] cursor-pointer disabled:cursor-default"
          style={{ border: "1px solid var(--border)", background: "var(--bg)" }}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>

        <div className="flex gap-1">
          {questions.map((_, idx) => {
            const ans = modQuiz[idx];
            return (
              <button
                key={idx}
                type="button"
                aria-label={`Question ${idx + 1}`}
                onClick={() => setCurrentIdx(idx)}
                className="h-2.5 w-2.5 rounded-full transition-transform cursor-pointer"
                style={{
                  background: ans?.correct
                    ? "var(--status-klar-border)"
                    : idx === currentIdx
                    ? "var(--brand)"
                    : "var(--border)",
                  transform: idx === currentIdx ? "scale(1.25)" : "scale(1)",
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          disabled={currentIdx === questions.length - 1}
          onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[0.85rem] font-semibold disabled:opacity-40 hover:bg-[var(--hover-tint)] cursor-pointer disabled:cursor-default"
          style={{ border: "1px solid var(--border)", background: "var(--bg)" }}
        >
          <span>Next question</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
