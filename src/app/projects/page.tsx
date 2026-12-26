import type { Metadata } from "next";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Projects",
  description: "Software and hardware builds, experiments, and case studies.",
};

export default function ProjectsPage() {
  return (
    <Container className="py-16">
      <div className="border-border bg-surface rounded-xl border p-8">
        <p className="text-accent font-mono text-xs">PHASE 2–3 PLACEHOLDER</p>
        <h1 className="text-ink mt-2 text-3xl font-bold tracking-tight">
          Projects
        </h1>
        <p className="text-ink-muted mt-3 max-w-xl text-sm leading-relaxed">
          Filterable project cards and MDX case studies (including{" "}
          <span className="text-ink font-medium">The Gambler&apos;s Dream</span>
          , <span className="text-ink font-medium">The Time Waste Project</span>
          , and both <span className="text-ink font-medium">To-Do List</span>{" "}
          apps) will be wired up in Phases 2 and 3.
        </p>
      </div>
    </Container>
  );
}
