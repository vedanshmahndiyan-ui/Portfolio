import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, FileText, Mail, ShieldCheck } from "lucide-react";
import { Container } from "@/components/Container";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { MonogramAvatar } from "@/components/MonogramAvatar";
import { siteConfig, type SkillLevel } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.description,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "profile",
    title: `About | ${siteConfig.name}`,
    description: siteConfig.description,
    url: "/about",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${siteConfig.name}`,
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
};

const levelLabel: Record<SkillLevel, string> = {
  core: "Core",
  "building-with": "Building With",
  learning: "Learning",
};

const levelStyle: Record<SkillLevel, string> = {
  core: "border-accent/40 bg-accent-soft text-accent",
  "building-with": "border-border-strong bg-surface-raised text-ink",
  learning: "border-border bg-canvas text-ink-muted",
};

export default function AboutPage() {
  const emailAddress = siteConfig.links.projectEmail.replace(/^mailto:/, "");

  return (
    <Container className="py-16">
      <section className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <MonogramAvatar size="lg" />
        <div className="max-w-2xl space-y-2">
          <p className="text-accent font-mono text-xs">
            ABOUT · {siteConfig.locationLabel.toUpperCase()}
          </p>
          <h1 className="text-ink text-3xl font-bold tracking-tight sm:text-4xl">
            {siteConfig.name}
          </h1>
          <p className="text-ink-muted text-base leading-relaxed">
            {siteConfig.description}
          </p>
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="mt-14 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2
            id="skills-heading"
            className="text-ink text-xl font-semibold tracking-tight"
          >
            Skills &amp; Current Focus
          </h2>
          <p className="text-ink-muted font-mono text-xs">
            Labeled honestly by experience level—no arbitrary % bars.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {siteConfig.skills.map((group) => (
            <div
              key={group.category}
              className="border-border bg-surface rounded-xl border p-5"
            >
              <h3 className="text-ink text-sm font-semibold">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <span className="text-ink-muted">{item.name}</span>
                    <span
                      className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] ${levelStyle[item.level]}`}
                    >
                      {levelLabel[item.level]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="contact-heading"
        className="border-border bg-surface mt-14 rounded-xl border p-6 sm:p-8"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-lg space-y-2">
            <p className="text-accent inline-flex items-center gap-1.5 font-mono text-xs">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              SAFE CONTACT
            </p>
            <h2
              id="contact-heading"
              className="text-ink text-xl font-semibold tracking-tight"
            >
              Get in Touch About Projects
            </h2>
            <p className="text-ink-muted text-sm leading-relaxed">
              Questions, feedback, or project ideas? Reach out through GitHub or
              the dedicated guardian-monitored project email below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="border-border-strong bg-surface-raised text-ink hover:border-accent hover:text-accent focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              GitHub Profile
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.links.projectEmail}
              className="bg-accent text-canvas focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:outline-none"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {emailAddress}
            </a>
            <CopyEmailButton email={emailAddress} />
            <Link
              href="/summary"
              className="border-border bg-canvas text-ink-muted hover:border-border-strong hover:text-ink focus-visible:ring-accent inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Printable Summary
            </Link>
          </div>
        </div>
      </section>
    </Container>
  );
}
