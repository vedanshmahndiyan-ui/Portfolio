import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, ExternalLink } from "lucide-react";
import { Container } from "@/components/Container";
import {
  DOMAIN_LABELS,
  getAllProjects,
  getProjectBySlug,
  STATUS_LABELS,
} from "@/lib/content";
import { renderMdxContent } from "@/lib/mdx";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllProjects().map(({ meta }) => ({ slug: meta.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.meta.title,
    description: project.meta.summary,
    alternates: {
      canonical: `/projects/${project.meta.slug}`,
    },
    openGraph: {
      type: "article",
      title: project.meta.title,
      description: project.meta.summary,
      url: `/projects/${project.meta.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: project.meta.title,
      description: project.meta.summary,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex(
    (entry) => entry.meta.slug === slug,
  );
  const project = allProjects[currentIndex];

  if (!project) {
    notFound();
  }

  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  const { meta, content } = project;
  const renderedBody = await renderMdxContent(content);

  return (
    <Container className="py-16">
      <Link
        href="/projects"
        className="text-ink-muted hover:text-accent focus-visible:ring-accent inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Projects
      </Link>

      <article className="mt-8">
        <header className="border-border border-b pb-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {meta.domains.map((domain) => (
              <span
                key={domain}
                className="border-accent/40 bg-accent-soft text-accent rounded-full border px-2.5 py-0.5"
              >
                {DOMAIN_LABELS[domain]}
              </span>
            ))}
            <span className="border-border bg-surface text-ink-muted rounded-full border px-2.5 py-0.5">
              {STATUS_LABELS[meta.status]}
            </span>
            <span className="text-ink-muted inline-flex items-center gap-1 px-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {meta.date}
            </span>
          </div>

          <h1 className="text-ink mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {meta.title}
          </h1>
          <p className="text-ink-muted mt-3 max-w-2xl text-base leading-relaxed sm:text-lg">
            {meta.summary}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            {meta.languages.map((lang) => (
              <span
                key={lang}
                className="border-border bg-surface text-ink rounded-md border px-2.5 py-1 font-mono text-xs"
              >
                {lang}
              </span>
            ))}
            {meta.technologies.map((tech) => (
              <span
                key={tech}
                className="border-border bg-canvas text-ink-muted rounded-md border px-2.5 py-1 font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          {(meta.links?.github || meta.links?.demo || meta.links?.video) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {meta.links.github && (
                <a
                  href={meta.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="border-border-strong bg-surface text-ink hover:border-accent hover:text-accent focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  View Source on GitHub
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {meta.links.demo && (
                <a
                  href={meta.links.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="bg-accent text-canvas focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
                >
                  Live Demo
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {meta.links.video && (
                <a
                  href={meta.links.video}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="border-border bg-surface-raised text-ink hover:border-border-strong focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
                >
                  Demo Video
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          )}

          {meta.coverImage && (
            <div className="border-border bg-canvas relative mt-6 aspect-[16/9] overflow-hidden rounded-xl border">
              <Image
                src={meta.coverImage}
                alt={`${meta.title} cover image`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 960px"
                unoptimized={meta.coverImage.toLowerCase().endsWith(".gif")}
                className="object-cover"
              />
            </div>
          )}

          {meta.metricsOrHighlights && meta.metricsOrHighlights.length > 0 && (
            <div className="border-border bg-surface mt-6 rounded-xl border p-4">
              <p className="text-accent font-mono text-xs">HIGHLIGHTS</p>
              <ul className="text-ink-muted mt-2 list-inside list-disc space-y-1 text-sm">
                {meta.metricsOrHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </header>

        <div className="prose prose-blueprint mt-10 max-w-none">
          {renderedBody}
        </div>
      </article>

      {(prevProject || nextProject) && (
        <nav
          aria-label="Project navigation"
          className="border-border mt-16 grid gap-4 border-t pt-8 sm:grid-cols-2"
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.meta.slug}`}
              className="group border-border bg-surface hover:border-border-strong focus-visible:ring-accent flex flex-col items-start rounded-xl border p-5 transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="text-ink-muted inline-flex items-center gap-1 font-mono text-xs">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous Project
              </span>
              <span className="text-ink group-hover:text-accent mt-2 text-base font-semibold transition-colors">
                {prevProject.meta.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.meta.slug}`}
              className="group border-border bg-surface hover:border-border-strong focus-visible:ring-accent flex flex-col items-end rounded-xl border p-5 text-right transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <span className="text-ink-muted inline-flex items-center gap-1 font-mono text-xs">
                Next Project
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="text-ink group-hover:text-accent mt-2 text-base font-semibold transition-colors">
                {nextProject.meta.title}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      )}
    </Container>
  );
}
