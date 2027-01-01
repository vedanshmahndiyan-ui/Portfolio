import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/Container";
import { PrintButton } from "@/components/PrintButton";
import { siteConfig, type SkillLevel } from "@/config/site";
import {
  DOMAIN_LABELS,
  getAllLabNotes,
  getAllProjects,
  STATUS_LABELS,
  TOPIC_LABELS,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Project Summary",
  description: `Print- and share-friendly project summary for ${siteConfig.name} — useful for hackathons, science fairs, and summer programs.`,
  alternates: { canonical: "/summary" },
  openGraph: {
    type: "profile",
    title: `Project Summary | ${siteConfig.name}`,
    description: `Concise overview of projects, skills, and active learning tracks for ${siteConfig.name}.`,
    url: "/summary",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `Project Summary | ${siteConfig.name}`,
    description: `Concise overview of projects, skills, and active learning tracks for ${siteConfig.name}.`,
    images: ["/opengraph-image"],
  },
};

const levelLabel: Record<SkillLevel, string> = {
  core: "Core",
  "building-with": "Building With",
  learning: "Learning",
};

export default function SummaryPage() {
  const projects = getAllProjects();
  const labNotes = getAllLabNotes();
  const emailAddress = siteConfig.links.projectEmail.replace(/^mailto:/, "");
  const githubHandle = siteConfig.links.github.replace(
    /^https?:\/\/(www\.)?/,
    "",
  );

  return (
    <Container className="py-12 sm:py-16 print:max-w-none print:px-0 print:py-0">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/about"
          className="text-ink-muted hover:text-accent focus-visible:ring-accent inline-flex items-center gap-1.5 rounded-md text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to About
        </Link>
        <PrintButton />
      </div>

      <article className="border-border bg-surface rounded-2xl border p-6 sm:p-10 print:rounded-none print:border-0 print:p-0">
        <header className="border-border flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="text-accent font-mono text-xs tracking-wide uppercase">
              Project Summary &amp; Builder Profile
            </p>
            <h1 className="text-ink text-3xl font-bold tracking-tight">
              {siteConfig.name}
            </h1>
            <p className="text-ink-muted text-sm font-medium">
              {siteConfig.tagline}
            </p>
          </div>

          <ul className="text-ink-muted space-y-1 font-mono text-xs sm:text-right">
            <li className="inline-flex items-center gap-1.5 sm:justify-end">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {siteConfig.locationLabel}
            </li>
            <li>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-accent underline-offset-4 hover:underline"
              >
                {githubHandle}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.links.projectEmail}
                className="hover:text-accent inline-flex items-center gap-1.5 underline-offset-4 hover:underline sm:justify-end"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {emailAddress}
              </a>
            </li>
          </ul>
        </header>

        <section className="mt-6">
          <h2 className="text-accent font-mono text-xs tracking-wider uppercase">
            Profile
          </h2>
          <p className="text-ink-muted mt-2 max-w-3xl text-sm leading-relaxed">
            {siteConfig.description}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-accent font-mono text-xs tracking-wider uppercase">
            Skills &amp; Experience Levels
          </h2>
          <div className="mt-3 grid gap-4 sm:grid-cols-3">
            {siteConfig.skills.map((group) => (
              <div
                key={group.category}
                className="border-border bg-canvas/50 break-inside-avoid rounded-xl border p-4 print:bg-white"
              >
                <h3 className="text-ink text-xs font-semibold tracking-wide uppercase">
                  {group.category}
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-xs">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="text-ink">{item.name}</span>
                      <span className="text-ink-muted shrink-0 font-mono text-[10px]">
                        {levelLabel[item.level]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-accent font-mono text-xs tracking-wider uppercase">
            Selected Projects ({projects.length})
          </h2>
          <div className="mt-3 space-y-4">
            {projects.map(({ meta }) => (
              <div
                key={meta.slug}
                className="border-border break-inside-avoid rounded-xl border p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="text-ink text-base font-semibold">
                      <Link
                        href={`/projects/${meta.slug}`}
                        className="hover:text-accent transition-colors"
                      >
                        {meta.title}
                      </Link>
                    </h3>
                    <span className="text-accent font-mono text-[11px]">
                      {meta.domains.map((d) => DOMAIN_LABELS[d]).join(" · ")}
                    </span>
                  </div>
                  <span className="text-ink-muted font-mono text-[11px]">
                    {STATUS_LABELS[meta.status]} · {meta.date}
                  </span>
                </div>

                <p className="text-ink-muted mt-1.5 text-sm leading-relaxed">
                  {meta.summary}
                </p>

                {meta.metricsOrHighlights &&
                  meta.metricsOrHighlights.length > 0 && (
                    <ul className="text-ink-muted mt-2 list-inside list-disc space-y-0.5 text-xs">
                      {meta.metricsOrHighlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-ink-muted">
                    {[...meta.languages, ...meta.technologies].join(", ")}
                  </span>
                  {meta.links?.github && (
                    <a
                      href={meta.links.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-accent inline-flex items-center gap-1 underline-offset-4 hover:underline"
                    >
                      Source
                      <ExternalLink
                        className="h-3 w-3 print:hidden"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 break-inside-avoid">
          <h2 className="text-accent font-mono text-xs tracking-wider uppercase">
            Currently Learning &amp; Notes
          </h2>
          <p className="text-ink mt-2 text-sm font-semibold">
            {siteConfig.currentlyLearning.title}
          </p>
          <p className="text-ink-muted mt-1 text-sm leading-relaxed">
            {siteConfig.currentlyLearning.summary}
          </p>

          {labNotes.length > 0 && (
            <ul className="text-ink-muted mt-3 space-y-1 text-xs">
              {labNotes.map(({ meta }) => (
                <li key={meta.slug}>
                  <span className="text-ink font-medium">{meta.title}</span>{" "}
                  <span className="font-mono text-[11px]">
                    ({TOPIC_LABELS[meta.topic]} · {meta.date})
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </article>
    </Container>
  );
}
