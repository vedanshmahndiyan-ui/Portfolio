import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/Container";
import { ProjectsBrowser } from "@/components/ProjectsBrowser";
import { getAllProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Browse Python, HTML/CSS, and JavaScript builds with domain, language, and status filters.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    title: "Projects",
    description:
      "Browse Python, HTML/CSS, and JavaScript builds with domain, language, and status filters.",
    url: "/projects",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects",
    description:
      "Browse Python, HTML/CSS, and JavaScript builds with domain, language, and status filters.",
    images: ["/opengraph-image"],
  },
};

export default function ProjectsPage() {
  const projectMetas = getAllProjects().map((entry) => entry.meta);

  return (
    <Container className="py-16">
      <div className="max-w-2xl space-y-3">
        <p className="text-accent font-mono text-xs">PROJECTS</p>
        <h1 className="text-ink text-3xl font-bold tracking-tight sm:text-4xl">
          Projects
        </h1>
        <p className="text-ink-muted text-base leading-relaxed">
          Filter builds by domain, language, status, or keyword. Active filters
          sync to the URL so you can bookmark or share specific views.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="border-border bg-surface text-ink-muted mt-10 rounded-xl border p-8 font-mono text-xs">
            Loading projects...
          </div>
        }
      >
        <ProjectsBrowser projects={projectMetas} />
      </Suspense>
    </Container>
  );
}
