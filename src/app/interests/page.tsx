import type { Metadata } from "next";
import { Calendar } from "lucide-react";
import { Container } from "@/components/Container";
import { getAllLabNotes, TOPIC_LABELS } from "@/lib/content";
import { renderMdxContent } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Learning Lab",
  description: "Notes, experiments, and active learning tracks.",
};

export default async function InterestsPage() {
  const notes = getAllLabNotes();
  const renderedNotes = await Promise.all(
    notes.map(async (note) => ({
      meta: note.meta,
      body: await renderMdxContent(note.content),
    })),
  );

  return (
    <Container className="py-16">
      <div className="max-w-2xl space-y-3">
        <p className="text-accent font-mono text-xs">LEARNING LAB</p>
        <h1 className="text-ink text-3xl font-bold tracking-tight sm:text-4xl">
          Learning Lab
        </h1>
        <p className="text-ink-muted text-base leading-relaxed">
          Short engineering notes, comparisons, and lessons documented as I
          build and explore.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {renderedNotes.map(({ meta, body }) => (
          <article
            key={meta.slug}
            className="border-border bg-surface rounded-xl border p-6 sm:p-8"
          >
            <header className="border-border border-b pb-5">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="border-accent/40 bg-accent-soft text-accent rounded-full border px-2.5 py-0.5">
                  {TOPIC_LABELS[meta.topic]}
                </span>
                <span className="text-ink-muted inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {meta.date}
                </span>
              </div>
              <h2 className="text-ink mt-3 text-2xl font-bold tracking-tight">
                {meta.title}
              </h2>
              <p className="text-ink-muted mt-2 text-sm leading-relaxed">
                {meta.summary}
              </p>
              {meta.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {meta.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border-border bg-canvas text-ink-muted rounded-md border px-2 py-0.5 font-mono text-[11px]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </header>

            <div className="prose prose-blueprint mt-6 max-w-none">{body}</div>
          </article>
        ))}
      </div>
    </Container>
  );
}
