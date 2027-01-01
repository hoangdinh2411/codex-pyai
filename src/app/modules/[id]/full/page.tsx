import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ModuleFullView } from "@/components/ModuleFullView";
import { ALL_MODULES } from "@/data";

export function generateStaticParams() {
  return Object.keys(ALL_MODULES).map((id) => ({ id }));
}

export default async function ModuleFullPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mod = ALL_MODULES[id];
  if (!mod) notFound();

  const tocItems = [
    ...mod.steps.map((s) => ({
      id: s.id,
      label: s.number ? `${s.number}. ${s.title}` : s.title,
      level: 2 as const,
    })),
    ...(mod.optionalItems.length > 0
      ? [{ id: "optional-materials", label: "Optional Materials", level: 2 as const }]
      : []),
  ];

  return (
    <AppShell tocItems={tocItems}>
      <ModuleFullView mod={mod} />
    </AppShell>
  );
}
