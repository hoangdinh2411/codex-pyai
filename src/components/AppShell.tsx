"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  PanelLeft,
  Search,
  Sun,
  Moon,
  ListTree,
  ArrowUp,
  Layers,
  Briefcase,
  Info,
  ClipboardCheck,
  Dumbbell,
} from "lucide-react";
import { NAV_SECTIONS } from "@/lib/navigation";
import { useCourse } from "@/lib/progress";
import { SnakeIcon } from "./SnakeIcon";
import { ContentsDrawer, TocItem } from "./ContentsDrawer";

const SECTION_ICONS = {
  modules: Layers,
  resources: Briefcase,
  about: Info,
  exam: ClipboardCheck,
  exercises: Dumbbell,
};

export function AppShell({
  children,
  tocItems = [],
}: {
  children: React.ReactNode;
  tocItems?: TocItem[];
}) {
  const pathname = usePathname();
  const { state, sidebarOpen, setSidebarOpen, toggleTheme } = useCourse();
  const [tocOpen, setTocOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Detect if we are on a module page (/modules/01 or /modules/01/full)
  const moduleMatch = pathname.match(/^\/modules\/(\d{2})(\/full)?\/?$/);
  const activeModuleId = moduleMatch ? moduleMatch[1] : null;
  const isFullPage = Boolean(moduleMatch?.[2]);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && (e.key === "x" || e.key === "X") && tocItems.length > 0) {
        e.preventDefault();
        setTocOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [tocItems.length]);

  // Close mobile sidebar on route change
  useEffect(() => {
    if (window.innerWidth <= 760) {
      setSidebarOpen(false);
    }
  }, [pathname, setSidebarOpen]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top sticky rail */}
      <header
        className="sticky top-0 z-30 flex items-center justify-between px-3"
        style={{
          height: "var(--bar-height)",
          background: "var(--bg)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Left controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            title={sidebarOpen ? "Hide the menu (Alt+Z)" : "Show the menu (Alt+Z)"}
            aria-label={sidebarOpen ? "Hide the menu (Alt+Z)" : "Show the menu (Alt+Z)"}
            className="flex h-9 w-9 items-center justify-center rounded-[8px] transition-colors hover:bg-[var(--hover-tint)] cursor-pointer"
            style={{ color: "var(--text-muted)" }}
          >
            <PanelLeft className="h-[18px] w-[18px]" />
          </button>

          <Link
            href="/search"
            title="Search the course"
            aria-label="Search the course"
            className="flex h-9 w-9 items-center justify-center rounded-[8px] transition-colors hover:bg-[var(--hover-tint)]"
            style={{
              color: pathname === "/search" ? "var(--brand)" : "var(--text-muted)",
              background: pathname === "/search" ? "var(--brand-soft)" : "transparent",
            }}
          >
            <Search className="h-[18px] w-[18px]" />
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            title="Switch between light and dark mode"
            aria-label="Switch between light and dark mode"
            className="flex h-9 w-9 items-center justify-center rounded-[8px] transition-colors hover:bg-[var(--hover-tint)] cursor-pointer"
            style={{ color: "var(--text-muted)" }}
          >
            {state.theme === "dark" ? (
              <Moon className="h-[18px] w-[18px]" />
            ) : (
              <Sun className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>

        {/* Center title */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 text-[0.95rem] font-bold tracking-tight no-underline"
          style={{ color: "var(--text)" }}
        >
          Codex of PyAI
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-1.5">
          {activeModuleId && (
            <nav
              aria-label="View"
              className="inline-flex items-center rounded-full p-0.5"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
              }}
            >
              <Link
                href={`/modules/${activeModuleId}`}
                className="rounded-full px-3 py-0.5 text-[0.82rem] font-semibold no-underline transition-colors"
                style={{
                  background: !isFullPage ? "var(--sidebar-active-bg)" : "transparent",
                  color: !isFullPage ? "var(--sidebar-active-text)" : "var(--text-muted)",
                }}
              >
                Guide
              </Link>
              <Link
                href={`/modules/${activeModuleId}/full`}
                className="rounded-full px-3 py-0.5 text-[0.82rem] font-semibold no-underline transition-colors"
                style={{
                  background: isFullPage ? "var(--sidebar-active-bg)" : "transparent",
                  color: isFullPage ? "var(--sidebar-active-text)" : "var(--text-muted)",
                }}
              >
                Full page
              </Link>
            </nav>
          )}

          {tocItems.length > 0 && (
            <button
              type="button"
              onClick={() => setTocOpen(true)}
              title="Contents of this page (Alt+X)"
              aria-label="Contents of this page (Alt+X)"
              className="flex h-9 w-9 items-center justify-center rounded-[8px] transition-colors hover:bg-[var(--hover-tint)] cursor-pointer"
              style={{ color: "var(--text-muted)" }}
            >
              <ListTree className="h-[18px] w-[18px]" />
            </button>
          )}

          {showBackToTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              title="Back to the top"
              aria-label="Back to the top"
              className="flex h-9 w-9 items-center justify-center rounded-[8px] transition-colors hover:bg-[var(--hover-tint)] cursor-pointer"
              style={{ color: "var(--text-muted)" }}
            >
              <ArrowUp className="h-[18px] w-[18px]" />
            </button>
          )}
        </div>
      </header>

      <div className="flex flex-1">
        {/* Mobile sidebar backdrop */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/30 md:hidden"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* Sidebar */}
        <aside
          aria-label="Course navigation"
          className={`fixed top-[var(--bar-height)] bottom-0 left-0 z-20 w-[var(--sidebar-width)] overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(.32,.72,0,1)] ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{
            background: "var(--sidebar-bg)",
            borderRight: "1px solid var(--border)",
          }}
        >
          <nav className="p-3 pb-10">
            {/* Top Course Overview link */}
            <Link
              href="/"
              className="mb-3 flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-[0.92rem] font-semibold no-underline transition-colors hover:bg-[var(--hover-tint)]"
              style={{
                background: pathname === "/" ? "var(--sidebar-active-bg)" : "transparent",
                color: pathname === "/" ? "var(--sidebar-active-text)" : "var(--text)",
              }}
            >
              {pathname === "/" && <SnakeIcon className="h-5 w-5 shrink-0" />}
              <span>Course Overview</span>
            </Link>

            {NAV_SECTIONS.map((section) => {
              const Icon = SECTION_ICONS[section.icon];
              return (
                <div
                  key={section.title}
                  className="mt-4 pt-3"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <div
                    className="mb-1.5 flex items-center gap-1.5 px-3 text-[0.7rem] font-semibold uppercase tracking-[0.09em]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{section.title}</span>
                  </div>
                  <ul className="m-0 list-none space-y-0.5 p-0">
                    {section.items.map((item) => {
                      const isActive =
                        pathname === item.href ||
                        (item.href.startsWith("/modules/") &&
                          pathname === `${item.href}/full`);

                      const completedCount =
                        section.icon === "modules" && item.number
                          ? (state.completedSteps[item.number] ?? []).length
                          : 0;

                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="flex items-center justify-between gap-2 rounded-[8px] px-3 py-1.5 text-[0.88rem] no-underline transition-colors hover:bg-[var(--hover-tint)]"
                            style={{
                              background: isActive
                                ? "var(--sidebar-active-bg)"
                                : "transparent",
                              color: isActive
                                ? "var(--sidebar-active-text)"
                                : "var(--text)",
                              fontWeight: isActive ? 700 : 400,
                            }}
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              {isActive && section.icon === "modules" && (
                                <SnakeIcon className="h-4 w-4 shrink-0" />
                              )}
                              {item.number && (
                                <span
                                  className="shrink-0 font-mono text-[0.78rem]"
                                  style={{
                                    color: isActive
                                      ? "var(--sidebar-active-text)"
                                      : "var(--text-muted)",
                                  }}
                                >
                                  {item.number}
                                </span>
                              )}
                              <span className="truncate">{item.label}</span>
                            </span>
                            {completedCount > 0 && (
                              <span
                                className="shrink-0 rounded-full px-1.5 py-0.2 text-[0.68rem] font-semibold"
                                style={{
                                  background: "var(--status-klar-bg)",
                                  color: "var(--status-klar-text)",
                                }}
                              >
                                {completedCount}
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Main content area */}
        <main
          className={`flex-1 transition-[padding-left] duration-300 ease-[cubic-bezier(.32,.72,0,1)] ${
            sidebarOpen ? "md:pl-[var(--sidebar-width)]" : "md:pl-0"
          }`}
        >
          <div className="mx-auto w-full max-w-[900px] px-[clamp(1.25rem,4vw,4rem)] pt-6 pb-12">
            {children}
          </div>
        </main>
      </div>

      <ContentsDrawer
        open={tocOpen}
        onClose={() => setTocOpen(false)}
        items={tocItems}
      />
    </div>
  );
}
