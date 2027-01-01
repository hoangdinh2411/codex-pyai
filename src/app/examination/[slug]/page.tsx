import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { InfoPageView } from "@/components/InfoPageView";
import { EXAM_PAGES } from "@/data/infoPages";
import { EXAM_NAV } from "@/lib/navigation";

export function generateStaticParams() {
  return Object.keys(EXAM_PAGES).map((slug) => ({ slug }));
}

export default async function ExaminationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = EXAM_PAGES[slug];
  if (!page) notFound();

  const idx = EXAM_NAV.findIndex((i) => i.href === `/examination/${slug}`);
  const prev = idx > 0 ? EXAM_NAV[idx - 1] : { href: "/", label: "Course Overview" };
  const next = idx >= 0 && idx < EXAM_NAV.length - 1 ? EXAM_NAV[idx + 1] : undefined;

  const tocItems = page.sections.map((s) => ({
    id: s.id,
    label: s.title,
    level: 2 as const,
  }));

  return (
    <AppShell tocItems={tocItems}>
      <InfoPageView page={page} prev={prev} next={next} />
    </AppShell>
  );
}
