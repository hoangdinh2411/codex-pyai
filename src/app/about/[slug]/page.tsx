import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { InfoPageView } from "@/components/InfoPageView";
import { ABOUT_PAGES } from "@/data/infoPages";
import { ABOUT_NAV } from "@/lib/navigation";

export function generateStaticParams() {
  return Object.keys(ABOUT_PAGES).map((slug) => ({ slug }));
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = ABOUT_PAGES[slug];
  if (!page) notFound();

  const idx = ABOUT_NAV.findIndex((i) => i.href === `/about/${slug}`);
  const prev = idx > 0 ? ABOUT_NAV[idx - 1] : { href: "/", label: "Course Overview" };
  const next = idx >= 0 && idx < ABOUT_NAV.length - 1 ? ABOUT_NAV[idx + 1] : undefined;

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
