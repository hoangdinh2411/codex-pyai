import { CalloutVariant } from "@/components/Callout";
import { ChecklistItemData } from "@/components/Checklist";

export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string; id?: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | {
      type: "code";
      code: string;
      language?: string;
      explain?: string[];
    }
  | {
      type: "callout";
      variant: CalloutVariant;
      title?: string;
      paragraphs: string[];
      items?: string[];
    }
  | {
      type: "checklist";
      scopeKey: string;
      items: ChecklistItemData[];
    }
  | {
      type: "os-tabs";
      macLinux: { code?: string; language?: string; text?: string };
      windows: { code?: string; language?: string; text?: string };
    }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
    }
  | {
      type: "details";
      summary: string;
      blocks: ContentBlock[];
    }
  | {
      type: "downloads";
      title?: string;
      files: { label: string; href: string; description?: string }[];
    };

export interface QuizQuestion {
  question: string;
  options: { key: "A" | "B" | "C" | "D"; text: string }[];
  correct: "A" | "B" | "C" | "D";
  explanation: string;
}

export interface ModuleStep {
  id: string;
  number?: number;
  title: string;
  kind: "step" | "theory" | "self-check" | "summary" | "optional";
  badge?: string;
  optionalTag?: string;
  blocks: ContentBlock[];
}

export interface ModuleData {
  id: string;
  title: string;
  intro: string;
  objectives: string[];
  steps: ModuleStep[];
  optionalItems: ModuleStep[];
  quiz: QuizQuestion[];
  hasExercise?: boolean;
}

export interface ExerciseTask {
  number: number;
  title: string;
  blocks: ContentBlock[];
  solutionLabel?: string;
  solutionBlocks?: ContentBlock[];
}

export interface ExerciseSection {
  id: string;
  title: string;
  intro?: string;
  tasks: ExerciseTask[];
}

export interface ExerciseData {
  id: string;
  moduleTitle: string;
  intro: string;
  sections: ExerciseSection[];
}

export interface InfoPageSection {
  id: string;
  title: string;
  blocks: ContentBlock[];
}

export interface InfoPageData {
  slug: string;
  eyebrow: string;
  title: string;
  intro?: string;
  sections: InfoPageSection[];
}
