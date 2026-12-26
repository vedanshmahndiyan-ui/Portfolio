import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { DOMAIN_LABELS, getAllProjects, STATUS_LABELS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software and hardware builds, experiments, and case studies.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <Container className="py-16">
      <div className="max-w-2xl space-y-3">
        <p className="text-accent font-mono text-xs">PROJECTS</p>
        <h1 className="text-ink text-3xl font-bold tracking-tight sm:text-4xl">
          Projects
        </h1>
        <p className="text-ink-muted text-base leading-relaxed">
          Validated MDX case studies generated at build time. Interactive
          domain, language, and status filters arrive in Phase 3.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {projects.map(({ meta }) => (
          <Link
            key={meta.slug}
            href={`/projects/${meta.slug}`}
            className="group border-border bg-surface hover:border-border-strong focus-visible:ring-accent flex flex-col justify-between rounded-xl border p-6 transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="text-accent">
                  {meta.domains.map((d) => DOMAIN_LABELS[d]).join(" · ")}
                </span>
                <span className="border-border bg-surface-raised text-ink-muted rounded-full border px-2 py-0.5">
                  {STATUS_LABELS[meta.status]}
                </span>
              </div>
              <h2 className="text-ink group-hover:text-accent mt-3 text-lg font-semibold transition-colors">
                {meta.title}
              </h2>
              <p className="text-ink-muted mt-2 text-sm leading-relaxed">
                {meta.summary}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {meta.languages.map((lang) => (
                  <span
                    key={lang}
                    className="border-border bg-canvas text-ink-muted rounded-md border px-2 py-0.5 font-mono text-[11px]"
                  >
                    {lang}
                  </span>
                ))}
              </div>
              <ArrowRight
                className="text-ink-muted group-hover:text-accent h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
