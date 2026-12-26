import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { siteConfig, type SkillLevel } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.description,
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
  return (
    <Container className="py-16">
      <section className="max-w-2xl space-y-4">
        <p className="text-accent font-mono text-xs">ABOUT</p>
        <h1 className="text-ink text-3xl font-bold tracking-tight sm:text-4xl">
          {siteConfig.name}
        </h1>
        <p className="text-ink-muted text-base leading-relaxed">
          {siteConfig.description}
        </p>
      </section>

      <section aria-labelledby="skills-heading" className="mt-12 space-y-6">
        <h2
          id="skills-heading"
          className="text-ink text-xl font-semibold tracking-tight"
        >
          Skills &amp; Current Focus
        </h2>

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
    </Container>
  );
}
