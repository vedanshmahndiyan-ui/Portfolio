# Technical Portfolio

Personal engineering portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **MDX** (validated at build time with **Zod**). Features a dark-first **Engineering Blueprint** theme with a light mode toggle, Shiki syntax highlighting, lazy-loaded Mermaid diagrams, URL-synced project filters, a `Cmd+K` quick-search palette, dynamic Open Graph images, and a print/PDF-ready project summary view (`/summary`).

## Quick Start (Local)

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Useful Commands

| Command                | Purpose                                                          |
| :--------------------- | :--------------------------------------------------------------- |
| `npm run dev`          | Start the local development server with hot reload               |
| `npm run build`        | Validate MDX schemas/images and build all static routes          |
| `npm run start`        | Serve the production build locally at `http://localhost:3000`    |
| `npm run typecheck`    | Run strict TypeScript checks (`tsc --noEmit`)                    |
| `npm run lint`         | Run ESLint checks                                                |
| `npm run format:check` | Check Prettier formatting                                        |
| `npm run images:check` | Check `public/images/` for embedded EXIF/IPTC/XMP metadata       |
| `npm run images:strip` | Strip metadata from photos in `public/images/` before committing |

---

## How to Add a New Project in 5 Minutes

All projects live as plain `.mdx` files under `src/content/projects/` — no database or CMS needed.

1. **Create a new file:** `src/content/projects/my-project.mdx`
   The filename (without `.mdx`) **must match** the `slug` field in frontmatter (lowercase kebab-case).

2. **Add the frontmatter template and write your case study:**

   ````mdx
   ---
   slug: "my-project"
   title: "My Project Title"
   summary: "One or two crisp lines describing what you built and why."
   date: "2027-01"
   featured: true
   status: "prototype" # shipped | prototype | in-progress | learning
   domains: ["web"] # web | cli | android | ios | ai-ml | electronics | system-design
   languages: ["Python", "TypeScript"]
   technologies: ["Next.js", "ESP32"]
   # coverImage: "/images/projects/my-project-cover.webp" # Optional
   links:
     github: "https://github.com/your-username/your-repo"
     # demo: "https://your-demo.example.com"
     # video: "https://..."
   metricsOrHighlights:
     - "Concise factual takeaway #1"
     - "Concise factual takeaway #2"
   ---

   ## Problem & Goal

   What were you trying to solve or learn?

   ## Architecture / Flow

   ```mermaid
   flowchart LR
       A["Input"] --> B["Processing"] --> C["Output"]
   ```

   ## What I Learned

   - Key lesson or challenge you solved.
   ````

3. **(Optional) Add a cover image or screenshot:**
   - Place it in `public/images/projects/` (prefer `.webp`/`.avif`, `< 300 KB`, `16:9` ratio).
   - Strip EXIF/GPS metadata **before** committing:
     ```bash
     npm run images:strip
     ```
   - See [public/images/README.md](./public/images/README.md) for the full media safety checklist.

4. **Check that everything builds cleanly:**

   ```bash
   npm run images:check && npm run typecheck && npm run lint && npm run build
   ```

   Malformed frontmatter, mismatched slugs, or missing `coverImage` files will fail loudly at build time.

5. **Commit and push to GitHub:**
   ```bash
   git add .
   git commit -m "content: add my-project case study"
   git push origin main
   ```
   Once connected to Vercel or Cloudflare Pages, pushing to `main` automatically deploys the updated site.

---

## How to Add a Learning Lab Note

Create `src/content/notes/my-note.mdx`:

```mdx
---
slug: "my-note"
title: "Short Title of What I Explored"
topic: "system-design" # system-design | electronics | ai-ml | ios | coding
date: "2027-01"
summary: "Brief 1-2 line overview of this note or comparison."
tags: ["architecture", "learning"]
---

Write your note, comparison, code snippets, or Mermaid diagrams here.
```

---

## Deploying to Vercel or Cloudflare Pages (Free Tier)

1. Import this GitHub repository into **Vercel** (recommended for zero-config Next.js) or **Cloudflare Pages**.
2. Keep the default build command (`npm run build`).
3. After your first deploy, copy the live HTTPS URL (e.g., `https://your-site.vercel.app`) and update `siteConfig.url` in [src/config/site.ts](./src/config/site.ts) so canonical links, `sitemap.xml`, `robots.txt`, and OG image URLs point to your real domain.
4. _(Optional)_ Enable privacy-friendly, cookie-less analytics in your host dashboard (Vercel Web Analytics or Cloudflare Web Analytics).
5. Run PageSpeed Insights on the live URL and spot-check on a real phone (Chrome/Safari/Firefox).

### Before Going Public (Privacy & Profile Sign-Off)

- Confirm the `[TODO]` display name vs. handle note in [src/config/site.ts](./src/config/site.ts) with a guardian.
- Never commit personal phone numbers, home/school addresses, daily schedules, API keys, or unstripped camera photos.
- Keep Git commit email set to your GitHub `@users.noreply.github.com` address.

---

## Documentation

- **Technical Specification:** [docs/TECHNICAL_SPEC.md](./docs/TECHNICAL_SPEC.md)
- **Phased Project Plan:** [docs/PROJECT_PLAN.md](./docs/PROJECT_PLAN.md)
- **Phase 0 Discovery & Privacy Workbook:** [docs/PHASE0_DISCOVERY.md](./docs/PHASE0_DISCOVERY.md)
