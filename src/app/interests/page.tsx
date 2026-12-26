import type { Metadata } from "next";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Learning Lab",
  description: "Notes, experiments, and active learning tracks.",
};

export default function InterestsPage() {
  return (
    <Container className="py-16">
      <div className="border-border bg-surface rounded-xl border p-8">
        <p className="text-accent font-mono text-xs">PHASE 2–3 PLACEHOLDER</p>
        <h1 className="text-ink mt-2 text-3xl font-bold tracking-tight">
          Learning Lab
        </h1>
        <p className="text-ink-muted mt-3 max-w-xl text-sm leading-relaxed">
          Technical notes and comparisons—starting with rebuilding the To-Do
          List app in Python vs. JavaScript—will live here once the MDX pipeline
          is added in Phase 2.
        </p>
      </div>
    </Container>
  );
}
