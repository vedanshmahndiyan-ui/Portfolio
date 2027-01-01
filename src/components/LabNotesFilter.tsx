"use client";

import { Calendar } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import {
  TOPIC_LABELS,
  type LabNoteMeta,
  type LabTopic,
} from "@/lib/content-types";

export interface RenderedLabNote {
  meta: LabNoteMeta;
  body: ReactNode;
}

interface LabNotesFilterProps {
  notes: RenderedLabNote[];
}

export function LabNotesFilter({ notes }: LabNotesFilterProps) {
  const [activeTopic, setActiveTopic] = useState<LabTopic | "all">("all");

  const availableTopics = useMemo<LabTopic[]>(() => {
    const set = new Set<LabTopic>();
    notes.forEach((n) => set.add(n.meta.topic));
    return Array.from(set).sort();
  }, [notes]);

  const filtered = useMemo(() => {
    if (activeTopic === "all") return notes;
    return notes.filter((n) => n.meta.topic === activeTopic);
  }, [notes, activeTopic]);

  return (
    <div className="mt-10 space-y-8">
      {availableTopics.length > 1 && (
        <div
          role="group"
          aria-label="Filter learning notes by topic"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveTopic("all")}
            aria-pressed={activeTopic === "all"}
            className={`focus-visible:ring-accent rounded-full border px-3 py-1 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none ${
              activeTopic === "all"
                ? "border-accent/50 bg-accent-soft text-accent"
                : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink"
            }`}
          >
            All ({notes.length})
          </button>
          {availableTopics.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setActiveTopic(topic)}
              aria-pressed={activeTopic === topic}
              className={`focus-visible:ring-accent rounded-full border px-3 py-1 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                activeTopic === topic
                  ? "border-accent/50 bg-accent-soft text-accent"
                  : "border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink"
              }`}
            >
              {TOPIC_LABELS[topic]}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-8">
        {filtered.map(({ meta, body }) => (
          <article
            key={meta.slug}
            id={meta.slug}
            className="border-border bg-surface scroll-mt-24 rounded-xl border p-6 sm:p-8"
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
    </div>
  );
}
