import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function CoursePrevNext({
  prev,
  next,
}: {
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
}) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="Through the course"
      className="mt-12 pt-6"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div
        className="mb-3 text-[0.72rem] font-bold uppercase tracking-wider"
        style={{ color: "var(--text-muted)" }}
      >
        Through the course
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            href={prev.href}
            className="group flex items-center gap-3 rounded-[10px] px-4 py-3 no-underline transition-colors hover:bg-[var(--hover-tint)]"
            style={{
              border: "1px solid var(--border)",
              background: "var(--bg-elevated)",
              color: "var(--text)",
            }}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" style={{ color: "var(--text-muted)" }} />
            <div className="min-w-0">
              <div className="text-[0.75rem]" style={{ color: "var(--text-muted)" }}>
                Back to
              </div>
              <div className="truncate font-semibold">{prev.label}</div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={next.href}
            className="group flex items-center justify-end gap-3 rounded-[10px] px-4 py-3 text-right no-underline transition-colors hover:bg-[var(--hover-tint)]"
            style={{
              border: "1px solid var(--border)",
              background: "var(--bg-elevated)",
              color: "var(--text)",
            }}
          >
            <div className="min-w-0">
              <div className="text-[0.75rem]" style={{ color: "var(--text-muted)" }}>
                Next module
              </div>
              <div className="truncate font-semibold">{next.label}</div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0" style={{ color: "var(--text-muted)" }} />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </nav>
  );
}
