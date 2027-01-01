import { z } from "zod";

export const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const DATE_REGEX = /^\d{4}-(?:0[1-9]|1[0-2])$/;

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
