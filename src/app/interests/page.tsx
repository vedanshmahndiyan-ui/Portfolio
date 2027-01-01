import type { Metadata } from "next";
import { Compass } from "lucide-react";
import { Container } from "@/components/Container";
import { LabNotesFilter } from "@/components/LabNotesFilter";
import { getAllLabNotes } from "@/lib/content";
import { renderMdxContent } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Learning Lab",
  description: "Notes, experiments, and upcoming learning tracks.",
  alternates: { canonical: "/interests" },
  openGraph: {
    type: "website",
    title: "Learning Lab",
    description: "Notes, experiments, and upcoming learning tracks.",
    url: "/interests",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learning Lab",
    description: "Notes, experiments, and upcoming learning tracks.",
    images: ["/opengraph-image"],
  },
};

const UPCOMING_TRACKS = [
  {
    tag: "SYSTEM DESIGN",
    title: "How Real-World Systems Fit Together",
    description:
      "Planning beginner-friendly architecture breakdowns with Mermaid diagrams—starting with simple client-server flows and APIs.",
  },
  {
    tag: "ELECTRONICS",
    title: "First Microcontroller & Sensor Build",
    description:
      "No hardware projects shipped yet. This track will hold circuit diagrams, bills of materials, and firmware notes once built.",
  },
  {
    tag: "MOBILE & AI / ML",
    title: "Exploring Mobile Apps & Applied Python ML",
    description:
      "Future experiments building beyond vanilla web apps and Python CLI scripts, documented honestly as I learn.",
  },
];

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
          build—kept clearly separate from planned tracks I haven&apos;t built
          yet.
        </p>
      </div>

      <LabNotesFilter notes={renderedNotes} />

      <section aria-labelledby="upcoming-tracks-heading" className="mt-16">
        <div className="mb-6 flex items-center gap-2">
          <Compass className="text-accent h-4 w-4" aria-hidden="true" />
          <h2
            id="upcoming-tracks-heading"
            className="text-ink text-xl font-semibold tracking-tight"
          >
            Upcoming Tracks (Planned)
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {UPCOMING_TRACKS.map((track) => (
            <div
              key={track.tag}
              className="border-border bg-surface rounded-xl border border-dashed p-5"
            >
              <p className="text-accent font-mono text-[11px]">{track.tag}</p>
              <h3 className="text-ink mt-2 text-base font-semibold">
                {track.title}
              </h3>
              <p className="text-ink-muted mt-2 text-sm leading-relaxed">
                {track.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </Container>
  );
}
