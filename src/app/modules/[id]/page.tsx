import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ModuleGuideView } from "@/components/ModuleGuideView";
import { ALL_MODULES } from "@/data";

export function generateStaticParams() {
  return Object.keys(ALL_MODULES).map((id) => ({ id }));
}

export default async function ModuleGuidePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const mod = ALL_MODULES[id];
  if (!mod) notFound();

  return (
    <AppShell>
      <ModuleGuideView mod={mod} />
    </AppShell>
  );
}
