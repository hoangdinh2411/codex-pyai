import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { InfoPageView } from "@/components/InfoPageView";
import { RESOURCE_PAGES } from "@/data/infoPages";
import { RESOURCE_NAV } from "@/lib/navigation";

export function generateStaticParams() {
  return Object.keys(RESOURCE_PAGES).map((slug) => ({ slug }));
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = RESOURCE_PAGES[slug];
  if (!page) notFound();

  const idx = RESOURCE_NAV.findIndex((i) => i.href === `/resources/${slug}`);
  const prev = idx > 0 ? RESOURCE_NAV[idx - 1] : { href: "/", label: "Course Overview" };
  const next = idx >= 0 && idx < RESOURCE_NAV.length - 1 ? RESOURCE_NAV[idx + 1] : undefined;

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
