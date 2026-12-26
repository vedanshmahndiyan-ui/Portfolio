import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");
const PROJECTS_DIR = path.join(CONTENT_ROOT, "projects");
const NOTES_DIR = path.join(CONTENT_ROOT, "notes");

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_REGEX = /^\d{4}-(?:0[1-9]|1[0-2])$/;

const safeExternalUrl = z
  .string()
  .url("Must be a valid URL")
  .refine(
    (value) => value.startsWith("https://") || value.startsWith("http://"),
    "External URLs must use http:// or https://",
  );

const localImagePath = z
  .string()
  .refine(
    (value) => value.startsWith("/images/") && !value.includes(".."),
    "Image paths must start with /images/ and cannot contain '..'",
  );

export const domainSchema = z.enum([
  "web",
  "cli",
  "android",
  "ios",
  "ai-ml",
  "electronics",
  "system-design",
]);

export const projectStatusSchema = z.enum([
  "shipped",
  "prototype",
  "in-progress",
  "learning",
]);

export const labTopicSchema = z.enum([
  "system-design",
  "electronics",
  "ai-ml",
  "ios",
  "coding",
]);

export const projectMetaSchema = z.object({
  slug: z
    .string()
    .regex(SLUG_REGEX, "Slug must be lowercase kebab-case (e.g. my-project)"),
  title: z.string().min(1, "Title is required"),
  summary: z.string().min(10, "Summary should be at least 10 characters"),
  date: z.string().regex(DATE_REGEX, "Date must be in YYYY-MM format"),
  featured: z.boolean(),
  status: projectStatusSchema,
  domains: z.array(domainSchema).min(1, "At least one domain is required"),
  languages: z
    .array(z.string().min(1))
    .min(1, "At least one language is required"),
  technologies: z.array(z.string().min(1)).default([]),
  coverImage: localImagePath.optional(),
  links: z
    .object({
      github: safeExternalUrl.optional(),
      demo: safeExternalUrl.optional(),
      video: safeExternalUrl.optional(),
      docs: safeExternalUrl.optional(),
    })
    .optional(),
  metricsOrHighlights: z.array(z.string().min(1)).optional(),
});

export const labNoteMetaSchema = z.object({
  slug: z
    .string()
    .regex(SLUG_REGEX, "Slug must be lowercase kebab-case (e.g. my-note)"),
  title: z.string().min(1, "Title is required"),
  topic: labTopicSchema,
  date: z.string().regex(DATE_REGEX, "Date must be in YYYY-MM format"),
  summary: z.string().min(10, "Summary should be at least 10 characters"),
  tags: z.array(z.string().min(1)).default([]),
});

export type Domain = z.infer<typeof domainSchema>;
export type ProjectStatus = z.infer<typeof projectStatusSchema>;
export type LabTopic = z.infer<typeof labTopicSchema>;
export type ProjectMeta = z.infer<typeof projectMetaSchema>;
export type LabNoteMeta = z.infer<typeof labNoteMetaSchema>;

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

function loadCollection<TMeta extends { slug: string; date: string }>(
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

export const DOMAIN_LABELS: Record<Domain, string> = {
  web: "Web",
  cli: "CLI",
  android: "Android",
  ios: "iOS",
  "ai-ml": "AI / ML",
  electronics: "Electronics",
  "system-design": "System Design",
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  prototype: "Prototype",
  "in-progress": "In Progress",
  learning: "Learning",
};

export const TOPIC_LABELS: Record<LabTopic, string> = {
  "system-design": "System Design",
  electronics: "Electronics",
  "ai-ml": "AI / ML",
  ios: "iOS",
  coding: "Coding",
};
