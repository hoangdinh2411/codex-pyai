"use client";

import React from "react";
import { InfoPageData } from "@/data/types";
import { BlockRenderer } from "./BlockRenderer";
import { CoursePrevNext } from "./CoursePrevNext";

export function InfoPageView({
  page,
  prev,
  next,
}: {
  page: InfoPageData;
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
}) {
  return (
    <div className="prose">
      <div className="mb-1 text-[0.88rem] font-semibold" style={{ color: "var(--text-muted)" }}>
        {page.eyebrow}
      </div>
      <h1>{page.title}</h1>
      {page.intro && <p className="text-[1.06rem]">{page.intro}</p>}

      {page.sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-20">
          <h2>{section.title}</h2>
          <BlockRenderer blocks={section.blocks} />
        </section>
      ))}

      <CoursePrevNext prev={prev} next={next} />
    </div>
  );
}
