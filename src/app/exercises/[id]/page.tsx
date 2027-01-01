import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ExercisePageView } from "@/components/ExercisePageView";
import { ALL_EXERCISES } from "@/data";

export function generateStaticParams() {
  return Object.keys(ALL_EXERCISES).map((id) => ({ id }));
}

export default async function ExercisePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ex = ALL_EXERCISES[id];
  if (!ex) notFound();

  const tocItems = ex.sections.flatMap((sec) => [
    { id: sec.id, label: sec.title, level: 2 as const, color: "var(--exercise-green)" },
    ...sec.tasks.map((t) => ({
      id: `task-${t.number}`,
      label: `Task ${t.number}: ${t.title}`,
      level: 3 as const,
    })),
  ]);

  return (
    <AppShell tocItems={tocItems}>
      <ExercisePageView ex={ex} />
    </AppShell>
  );
}
