import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import {
  DOMAIN_LABELS,
  STATUS_LABELS,
  type ProjectMeta,
} from "@/lib/content-types";

interface ProjectCardProps {
  meta: ProjectMeta;
}

export function ProjectCard({ meta }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${meta.slug}`}
      className="group border-border bg-surface hover:border-border-strong focus-visible:ring-accent flex flex-col justify-between rounded-xl border p-6 transition-colors focus-visible:ring-2 focus-visible:outline-none"
    >
      <div>
        {meta.coverImage && (
          <div className="border-border bg-canvas relative mb-4 aspect-[16/9] overflow-hidden rounded-lg border">
            <Image
              src={meta.coverImage}
              alt={`${meta.title} preview`}
              fill
              sizes="(max-width: 640px) 100vw, 460px"
              unoptimized={meta.coverImage.toLowerCase().endsWith(".gif")}
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-accent">
            {meta.domains.map((domain) => DOMAIN_LABELS[domain]).join(" · ")}
          </span>
          <span className="border-border bg-surface-raised text-ink-muted rounded-full border px-2 py-0.5">
            {STATUS_LABELS[meta.status]}
          </span>
        </div>
        <h3 className="text-ink group-hover:text-accent mt-3 text-lg font-semibold transition-colors">
          {meta.title}
        </h3>
        <p className="text-ink-muted mt-2 text-sm leading-relaxed">
          {meta.summary}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {meta.languages.map((lang) => (
            <span
              key={lang}
              className="border-border bg-canvas text-ink-muted rounded-md border px-2 py-0.5 font-mono text-[11px]"
            >
              {lang}
            </span>
          ))}
          <span className="text-ink-muted ml-1 inline-flex items-center gap-1 font-mono text-[11px]">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            {meta.date}
          </span>
        </div>
        <ArrowRight
          className="text-ink-muted group-hover:text-accent h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
