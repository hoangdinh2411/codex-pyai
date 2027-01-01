"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";

export type ThemeMode = "light" | "dark";
export type GuideViewMode = "list" | "map";
export type OsMode = "mac-linux" | "windows";

export interface QuizAnswerState {
  selected: string;
  correct: boolean;
}

interface PersistedState {
  completedSteps: Record<string, string[]>;
  quizAnswers: Record<string, Record<number, QuizAnswerState>>;
  checklistItems: Record<string, string[]>;
  guideViewMode: GuideViewMode;
  osMode: OsMode;
  theme: ThemeMode;
}

const DEFAULT_STATE: PersistedState = {
  completedSteps: {},
  quizAnswers: {},
  checklistItems: {},
  guideViewMode: "list",
  osMode: "mac-linux",
  theme: "light",
};

const STORAGE_KEY = "codex-pyai-state-v1";

interface CourseContextValue {
  state: PersistedState;
  hydrated: boolean;
  sidebarOpen: boolean;
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  toggleTheme: () => void;
  setGuideViewMode: (mode: GuideViewMode) => void;
  setOsMode: (mode: OsMode) => void;
  toggleStepComplete: (moduleId: string, stepId: string) => void;
  setStepComplete: (moduleId: string, stepId: string, done: boolean) => void;
  isStepComplete: (moduleId: string, stepId: string) => boolean;
  recordQuizAnswer: (moduleId: string, questionIdx: number, selected: string, correct: boolean) => void;
  toggleChecklistItem: (scopeKey: string, itemId: string) => void;
  isChecklistItemChecked: (scopeKey: string, itemId: string) => boolean;
  resetModuleProgress: (moduleId: string) => void;
}

const CourseContext = createContext<CourseContextValue | null>(null);

export function CourseProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Hydrate from localStorage on mount
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedState>;
          setState((prev) => ({
            ...prev,
            ...parsed,
            completedSteps: parsed.completedSteps ?? {},
            quizAnswers: parsed.quizAnswers ?? {},
            checklistItems: parsed.checklistItems ?? {},
          }));
          if (parsed.theme === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
          } else {
            document.documentElement.removeAttribute("data-theme");
          }
        }
      } catch {
        // ignore storage errors
      }
      if (window.innerWidth <= 760) {
        setSidebarOpen(false);
      }
      setHydrated(true);
    });
  }, []);

  // Persist to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state, hydrated]);

  // Alt+Z keyboard shortcut for sidebar & auto-collapse on narrow resize
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === "z" || e.key === "Z")) {
        e.preventDefault();
        setSidebarOpen((prev) => !prev);
      }
    };
    const onResize = () => {
      if (window.innerWidth <= 760) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const nextTheme: ThemeMode = prev.theme === "light" ? "dark" : "light";
      if (nextTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      return { ...prev, theme: nextTheme };
    });
  }, []);

  const setGuideViewMode = useCallback((mode: GuideViewMode) => {
    setState((prev) => ({ ...prev, guideViewMode: mode }));
  }, []);

  const setOsMode = useCallback((mode: OsMode) => {
    setState((prev) => ({ ...prev, osMode: mode }));
  }, []);

  const toggleStepComplete = useCallback((moduleId: string, stepId: string) => {
    setState((prev) => {
      const current = prev.completedSteps[moduleId] ?? [];
      const exists = current.includes(stepId);
      const updated = exists
        ? current.filter((id) => id !== stepId)
        : [...current, stepId];
      return {
        ...prev,
        completedSteps: { ...prev.completedSteps, [moduleId]: updated },
      };
    });
  }, []);

  const setStepComplete = useCallback((moduleId: string, stepId: string, done: boolean) => {
    setState((prev) => {
      const current = prev.completedSteps[moduleId] ?? [];
      const exists = current.includes(stepId);
      if (done && exists) return prev;
      if (!done && !exists) return prev;
      const updated = done ? [...current, stepId] : current.filter((id) => id !== stepId);
      return {
        ...prev,
        completedSteps: { ...prev.completedSteps, [moduleId]: updated },
      };
    });
  }, []);

  const isStepComplete = useCallback(
    (moduleId: string, stepId: string) => {
      return (state.completedSteps[moduleId] ?? []).includes(stepId);
    },
    [state.completedSteps]
  );

  const recordQuizAnswer = useCallback(
    (moduleId: string, questionIdx: number, selected: string, correct: boolean) => {
      setState((prev) => {
        const modQuiz = prev.quizAnswers[moduleId] ?? {};
        return {
          ...prev,
          quizAnswers: {
            ...prev.quizAnswers,
            [moduleId]: {
              ...modQuiz,
              [questionIdx]: { selected, correct },
            },
          },
        };
      });
    },
    []
  );

  const toggleChecklistItem = useCallback((scopeKey: string, itemId: string) => {
    setState((prev) => {
      const current = prev.checklistItems[scopeKey] ?? [];
      const exists = current.includes(itemId);
      const updated = exists
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];
      return {
        ...prev,
        checklistItems: { ...prev.checklistItems, [scopeKey]: updated },
      };
    });
  }, []);

  const isChecklistItemChecked = useCallback(
    (scopeKey: string, itemId: string) => {
      return (state.checklistItems[scopeKey] ?? []).includes(itemId);
    },
    [state.checklistItems]
  );

  const resetModuleProgress = useCallback((moduleId: string) => {
    setState((prev) => {
      const nextCompleted = { ...prev.completedSteps };
      delete nextCompleted[moduleId];
      const nextQuiz = { ...prev.quizAnswers };
      delete nextQuiz[moduleId];
      const nextChecklist = { ...prev.checklistItems };
      delete nextChecklist[moduleId];
      return {
        ...prev,
        completedSteps: nextCompleted,
        quizAnswers: nextQuiz,
        checklistItems: nextChecklist,
      };
    });
  }, []);

  return (
    <CourseContext.Provider
      value={{
        state,
        hydrated,
        sidebarOpen,
        setSidebarOpen,
        toggleTheme,
        setGuideViewMode,
        setOsMode,
        toggleStepComplete,
        setStepComplete,
        isStepComplete,
        recordQuizAnswer,
        toggleChecklistItem,
        isChecklistItemChecked,
        resetModuleProgress,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourse() {
  const ctx = useContext(CourseContext);
  if (!ctx) throw new Error("useCourse must be used inside CourseProvider");
  return ctx;
}
