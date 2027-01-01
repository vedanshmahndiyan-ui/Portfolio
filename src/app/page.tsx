import Link from "next/link";
import { ArrowRight, Compass, Cpu, FolderGit2, Terminal } from "lucide-react";
import { Container } from "@/components/Container";
import { MonogramAvatar } from "@/components/MonogramAvatar";
import { ProjectCard } from "@/components/ProjectCard";
import { siteConfig } from "@/config/site";
import { getFeaturedProjects } from "@/lib/content";

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();

  return (
    <Container className="py-16 sm:py-24">
      <section className="flex flex-col items-start gap-6">
        <div className="flex items-center gap-4">
          <MonogramAvatar size="lg" />
          <div className="border-border bg-surface text-accent inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs">
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>engineering-blueprint // v0.1</span>
          </div>
        </div>

        <div className="max-w-2xl space-y-4">
          <h1 className="text-ink text-4xl font-bold tracking-tight sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="text-accent font-mono text-sm sm:text-base">
            {siteConfig.tagline}
          </p>
          <p className="text-ink-muted text-base leading-relaxed sm:text-lg">
            {siteConfig.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/projects"
            className="bg-accent text-canvas focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
          >
            Explore Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/about"
            className="border-border bg-surface text-ink hover:border-border-strong focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            About &amp; Skills
          </Link>
        </div>
      </section>

      <section aria-labelledby="focus-areas-heading" className="mt-20">
        <div className="mb-6 flex items-center gap-2">
          <Cpu className="text-accent h-4 w-4" aria-hidden="true" />
          <h2
            id="focus-areas-heading"
            className="text-ink text-xl font-semibold tracking-tight"
          >
            Focus Areas
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {siteConfig.focusAreas.map((area) => {
            const linksToProjects =
              area.domainSlug === "web" || area.domainSlug === "cli";
            const href = linksToProjects
              ? `/projects?domain=${area.domainSlug}`
              : "/interests";

            return (
              <Link
                key={area.id}
                href={href}
                className="group border-border bg-surface hover:border-border-strong focus-visible:ring-accent rounded-xl border p-5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <p className="text-accent mb-2 font-mono text-xs">
                  /{area.domainSlug}
                </p>
                <h3 className="text-ink group-hover:text-accent text-base font-semibold transition-colors">
                  {area.title}
                </h3>
                <p className="text-ink-muted mt-2 text-sm leading-relaxed">
                  {area.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {featuredProjects.length > 0 && (
        <section aria-labelledby="featured-projects-heading" className="mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <FolderGit2 className="text-accent h-4 w-4" aria-hidden="true" />
              <h2
                id="featured-projects-heading"
                className="text-ink text-xl font-semibold tracking-tight"
              >
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="text-ink-muted hover:text-accent focus-visible:ring-accent inline-flex items-center gap-1 rounded-md text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              View all projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {featuredProjects.map(({ meta }) => (
              <ProjectCard key={meta.slug} meta={meta} />
            ))}
          </div>
        </section>
      )}

      <section
        aria-labelledby="currently-learning-heading"
        className="border-border bg-surface mt-16 rounded-xl border p-6"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-1.5">
            <p className="text-accent inline-flex items-center gap-1.5 font-mono text-xs">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              CURRENTLY LEARNING
            </p>
            <h2
              id="currently-learning-heading"
              className="text-ink text-lg font-semibold"
            >
              {siteConfig.currentlyLearning.title}
            </h2>
            <p className="text-ink-muted text-sm leading-relaxed">
              {siteConfig.currentlyLearning.summary}
            </p>
          </div>
          <Link
            href={siteConfig.currentlyLearning.href}
            className="border-border bg-surface-raised text-ink hover:border-border-strong focus-visible:ring-accent inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            Learning Lab
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </Container>
  );
}
