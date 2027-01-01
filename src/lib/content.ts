import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { z } from "zod";
import {
  DOMAIN_LABELS,
  STATUS_LABELS,
  TOPIC_LABELS,
  domainSchema,
  labNoteMetaSchema,
  labTopicSchema,
  projectMetaSchema,
  projectStatusSchema,
  type Domain,
  type LabNoteMeta,
  type LabTopic,
  type ProjectMeta,
  type ProjectStatus,
} from "@/lib/content-types";

export {
  DOMAIN_LABELS,
  STATUS_LABELS,
  TOPIC_LABELS,
  domainSchema,
  labNoteMetaSchema,
  labTopicSchema,
  projectMetaSchema,
  projectStatusSchema,
  type Domain,
  type LabNoteMeta,
  type LabTopic,
  type ProjectMeta,
  type ProjectStatus,
};

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");
const PROJECTS_DIR = path.join(CONTENT_ROOT, "projects");
const NOTES_DIR = path.join(CONTENT_ROOT, "notes");

export interface ProjectEntry {
  meta: ProjectMeta;
  content: string;
}

export interface LabNoteEntry {
  meta: LabNoteMeta;
  content: string;
}

function listMdxFiles(dirPath: string): string[] {
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  return fs
    .readdirSync(dirPath)
    .filter((file) => file.endsWith(".mdx"))
    .sort();
}

function loadCollection<
  TMeta extends { slug: string; date: string; coverImage?: string },
>(
  dirPath: string,
  schema: z.ZodType<TMeta>,
  collectionLabel: string,
): Array<{ meta: TMeta; content: string }> {
  const files = listMdxFiles(dirPath);
  const seenSlugs = new Set<string>();
  const entries: Array<{ meta: TMeta; content: string }> = [];

  for (const filename of files) {
    const filePath = path.join(dirPath, filename);
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);
    const expectedSlug = filename.replace(/\.mdx$/, "");

    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const issues = parsed.error.issues
        .map(
          (issue) =>
            `  - ${issue.path.join(".") || "(root)"}: ${issue.message}`,
        )
        .join("\n");
      throw new Error(
        `Invalid ${collectionLabel} frontmatter in "${filename}":\n${issues}`,
      );
    }

    if (parsed.data.slug !== expectedSlug) {
      throw new Error(
        `Slug mismatch in ${collectionLabel} file "${filename}": frontmatter slug "${parsed.data.slug}" must match filename "${expectedSlug}".`,
      );
    }

    if (seenSlugs.has(parsed.data.slug)) {
      throw new Error(
        `Duplicate ${collectionLabel} slug "${parsed.data.slug}" found in "${filename}".`,
      );
    }

    if (parsed.data.coverImage) {
      const relativeImagePath = parsed.data.coverImage.replace(/^\/+/, "");
      const absoluteImagePath = path.join(
        process.cwd(),
        "public",
        relativeImagePath,
      );
      if (!fs.existsSync(absoluteImagePath)) {
        throw new Error(
          `Missing coverImage file for ${collectionLabel} "${filename}": expected "${absoluteImagePath}" to exist.`,
        );
      }
    }

    seenSlugs.add(parsed.data.slug);
    entries.push({ meta: parsed.data, content: content.trim() });
  }

  return entries.sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

export function getAllProjects(): ProjectEntry[] {
  return loadCollection(PROJECTS_DIR, projectMetaSchema, "project");
}

export function getFeaturedProjects(): ProjectEntry[] {
  return getAllProjects().filter((project) => project.meta.featured);
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return getAllProjects().find((project) => project.meta.slug === slug);
}

export function getAllLabNotes(): LabNoteEntry[] {
  return loadCollection(NOTES_DIR, labNoteMetaSchema, "lab note");
}

export function getLabNoteBySlug(slug: string): LabNoteEntry | undefined {
  return getAllLabNotes().find((note) => note.meta.slug === slug);
}
