"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { ALL_MODULES, ALL_EXERCISES } from "@/data";
import { RESOURCE_PAGES, ABOUT_PAGES, EXAM_PAGES } from "@/data/infoPages";
import { Search as SearchIcon, X } from "lucide-react";

interface SearchEntry {
  title: string;
  href: string;
  category: string;
  snippet: string;
  searchText: string;
}

function buildIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [
    {
      title: "Course Overview — Python for AI",
      href: "/",
      category: "Overview",
      snippet:
        "In this course you go from Python as a language to a machine learning model that someone else can use. Two things are graded: The Project and The Digital Exam.",
      searchText:
        "course overview python for ai pandas project digital exam modules schedule grading ig g vg",
    },
  ];

  for (const mod of Object.values(ALL_MODULES)) {
    const stepTitles = mod.steps.map((s) => s.title).join(" • ");
    const fullText = [
      mod.title,
      mod.intro,
      ...mod.objectives,
      ...mod.steps.map((s) => s.title),
      ...mod.quiz.map((q) => q.question),
    ]
      .join(" ")
      .toLowerCase();

    entries.push({
      title: `Module ${mod.id}: ${mod.title}`,
      href: `/modules/${mod.id}`,
      category: "Module",
      snippet: `${mod.intro} (${stepTitles})`,
      searchText: fullText,
    });
  }

  for (const ex of Object.values(ALL_EXERCISES)) {
    const taskTitles = ex.sections.flatMap((s) => s.tasks.map((t) => t.title)).join(" • ");
    entries.push({
      title: `Exercises ${ex.id}: ${ex.moduleTitle}`,
      href: `/exercises/${ex.id}`,
      category: "Exercises",
      snippet: `${ex.intro} ${taskTitles}`,
      searchText: `${ex.moduleTitle} ${ex.intro} ${taskTitles}`.toLowerCase(),
    });
  }

  const infoGroups = [
    { prefix: "/resources", label: "Resources", map: RESOURCE_PAGES },
    { prefix: "/about", label: "About the Course", map: ABOUT_PAGES },
    { prefix: "/examination", label: "Examinations", map: EXAM_PAGES },
  ];

  for (const group of infoGroups) {
    for (const page of Object.values(group.map)) {
      const secTitles = page.sections.map((s) => s.title).join(" • ");
      entries.push({
        title: page.title,
        href: `${group.prefix}/${page.slug}`,
        category: group.label,
        snippet: `${page.intro ?? ""} (${secTitles})`,
        searchText: `${page.title} ${page.intro ?? ""} ${secTitles}`.toLowerCase(),
      });
    }
  }

  return entries;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const index = useMemo(() => buildIndex(), []);

  const trimmed = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!trimmed) return [];
    const terms = trimmed.split(/\s+/).filter(Boolean);
    return index.filter((entry) =>
      terms.every(
        (term) =>
          entry.title.toLowerCase().includes(term) ||
          entry.searchText.includes(term)
      )
    );
  }, [index, trimmed]);

  return (
    <AppShell>
      <div className="prose">
        <div className="mb-1 text-[0.88rem] font-semibold" style={{ color: "var(--text-muted)" }}>
          Search
        </div>
        <h1>Search the Course</h1>
        <p>Searches all the published material.</p>

        <div className="relative my-5">
          <SearchIcon
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--text-muted)" }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search (e.g. pandas, git, dataclass, exam...)"
            aria-label="Search this site"
            className="w-full rounded-[10px] py-2.5 pr-20 pl-10 text-[1rem] outline-none transition-colors"
            style={{
              background: "var(--bg-elevated)",
              border: "1.5px solid var(--border)",
              color: "var(--text)",
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-2.5 inline-flex -translate-y-1/2 items-center gap-1 rounded-md px-2 py-1 text-[0.78rem] font-semibold hover:bg-[var(--hover-tint)] cursor-pointer"
              style={{ color: "var(--text-muted)" }}
            >
              <X className="h-3.5 w-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {trimmed && (
          <div>
            <p className="text-[0.88rem] font-semibold" style={{ color: "var(--text-muted)" }}>
              {results.length} {results.length === 1 ? "result" : "results"} for &ldquo;{query.trim()}&rdquo;
            </p>

            {results.length === 0 ? (
              <p style={{ color: "var(--text-muted)" }}>
                No matching pages found. Try another keyword like <code>pandas</code>,{" "}
                <code>pytest</code>, or <code>git</code>.
              </p>
            ) : (
              <div className="space-y-3">
                {results.map((r) => (
                  <Link
                    key={r.href}
                    href={r.href}
                    className="block rounded-[10px] p-4 no-underline transition-colors hover:bg-[var(--hover-tint)]"
                    style={{
                      background: "var(--bg-elevated)",
                      border: "1px solid var(--border)",
                      color: "var(--text)",
                    }}
                  >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <span className="font-bold text-[1.02rem]" style={{ color: "var(--accent)" }}>
                        {r.title}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[0.72rem] font-semibold"
                        style={{
                          background: "var(--bg)",
                          border: "1px solid var(--border)",
                          color: "var(--text-muted)",
                        }}
                      >
                        {r.category}
                      </span>
                    </div>
                    <p className="m-0 text-[0.9rem]" style={{ color: "var(--text-muted)" }}>
                      {r.snippet}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
