# Detailed Project Plan — Portfolio Website

This plan breaks the implementation into **6 structured phases**, designed so the portfolio can ship quickly with real projects and then grow incrementally as your nephew builds more in Electronics, AI/ML, System Design, Web, Android, and iOS.

---

## Phase 0: Discovery, Content Gathering & Safety Sign-Off
**Goal:** Gather real project material and confirm visual/technical preferences before writing UI code.

- [x] **Profile & Privacy Review (Guardian + Nephew):**
  - Avatar (`Geometric monogram / custom maker illustration`) and safe contact setup (`GitHub + dedicated guardian-monitored project email`) confirmed.
  - Privacy checklist & fillable profile draft created in `docs/PHASE0_DISCOVERY.md` and `src/config/site.ts` (ready for nephew & guardian to swap in final `[TODO]` handle, bio, and approved links; no sensitive details or EXIF GPS data allowed).
- [x] **Project Inventory (6 Structured Outlines Prepared Across Domains):**
  - **Web / JS / TS:** Structured outline prepared in `docs/PHASE0_DISCOVERY.md`.
  - **Android / Mobile:** Android outline + `"Currently Learning iOS"` outline prepared in `docs/PHASE0_DISCOVERY.md`.
  - **AI/ML (Python):** Structured outline prepared in `docs/PHASE0_DISCOVERY.md`.
  - **Electronics / System Design:** Electronics hardware outline + System Design breakdown outline (plus a `LabNote` starter) prepared in `docs/PHASE0_DISCOVERY.md`.
- [x] **Stack Sign-Off:**
  - Confirmed `Next.js (App Router) + TypeScript + Tailwind CSS + MDX` (per `docs/TECHNICAL_SPEC.md`).
- [x] **Visual Theme Preference:**
  - Confirmed **Dark-first "Engineering Blueprint" with Light toggle** (`siteConfig.theme` in `src/config/site.ts` and `docs/TECHNICAL_SPEC.md`).

**Exit Criteria:** Draft `src/config/site.ts`, `public/images/` media prep folders (`public/images/README.md`), and 6 structured project outlines (`docs/PHASE0_DISCOVERY.md`) are ready for Phase 1 scaffolding and Phase 2 content fill-in.

---

## Phase 1: Repository Setup & Core Foundation
**Goal:** Scaffold a clean, type-safe project skeleton with automated quality checks.

- [x] Initialize Git repository (`.gitignore` excluding `.env*`, build artifacts, OS files).
- [x] Scaffold **Next.js (App Router) + TypeScript + Tailwind CSS**.
- [x] Configure tooling: ESLint, Prettier, strict TypeScript (`strict: true`), and Tailwind typography plugin.
- [x] Set up design tokens: fonts (`Inter` + `JetBrains Mono`), light/dark theme provider, and responsive layout shell (`Navbar`, `Footer`, `Container`).
- [x] Implement `src/config/site.ts` for centralized bio, navigation, and approved social links.

**Exit Criteria:** App runs locally with zero lint/type errors, responsive header/footer, and working dark/light theme toggle.

---

## Phase 2: Content Engine & Schema Validation
**Goal:** Build the MDX content pipeline so adding new projects/notes is effortless.

- [x] Define `ProjectMeta` and `LabNote` schemas using `zod` in `src/lib/content.ts`.
- [x] Configure MDX rendering with syntax highlighting (Python, TypeScript, Swift/Kotlin, C++) and Mermaid diagram support for System Design & Electronics block diagrams.
- [x] Add build-time validation so missing required frontmatter fields or broken slug formats fail loudly.
- [x] Create starter MDX files using the verified Phase 0 projects (4 projects + 1 starter Learning Lab note).

**Exit Criteria:** MDX files load cleanly at build time with validated metadata, syntax-highlighted code blocks, and rendered diagrams.

---

## Phase 3: Core Pages & Interactive Project Filtering
**Goal:** Implement the complete user-facing experience across all primary routes.

- [x] **Home (`/`):**
  - Hero section communicating who he is (10th-standard builder in India) and what he works on.
  - Focus Areas grid (`Web Development`, `Python & CLI Projects`, `System Design (Exploring)`, `Electronics, AI/ML & Mobile (Up Next)`).
  - Featured Projects section + "Currently Learning" callout.
- [x] **Projects Hub (`/projects`):**
  - Interactive filter bar by **Domain**, **Language** (`Python`, `HTML`, `CSS`, `JavaScript`, etc.), **Status**, and search keyword.
  - URL query-param sync (`?domain=web&lang=JavaScript`) so filtered views are shareable.
- [x] **Project Case Study (`/projects/[slug]`):**
  - Metadata header (date/status/stack badges/GitHub & demo buttons).
  - Structured body: Problem -> Architecture/Flow -> Implementation -> Challenges & Learnings.
  - Next/Previous project navigation.
- [x] **Interests & Learning Lab (`/interests`):**
  - Curated notes with topic filtering and clearly labeled upcoming (planned) tracks.
- [x] **About & Contact (`/about`):**
  - Story/background, categorized skills (`Core`, `Building With`, `Learning`), and safe contact links with copy-email button.

**Exit Criteria:** All routes navigate cleanly, filters work smoothly on desktop and mobile, and all Phase 0 projects are published.

---

## Phase 4: Technical Polish, Media & Showcases
**Goal:** Elevate the engineering craft so the site itself reflects his technical ability.

- [x] Optimize all images/GIFs (`next/image`, responsive sizes, clean aspect ratios) and strip EXIF metadata from any hardware/desk photos. *(Pipeline ready: `next/image` wired in `ProjectCard`, project case studies, and MDX with AVIF/WebP + GIF passthrough, build-time `coverImage` check, and `npm run images:check` / `npm run images:strip` in `scripts/strip-exif.mjs`. `public/images/` currently has no photos yet — run `npm run images:strip` whenever adding real media.)*
- [x] Add interactive polish: keyboard shortcuts or command-palette search (optional `Cmd+K` for projects/notes), copy-to-clipboard on code snippets, and smooth reduced-motion-safe transitions.
- [x] Configure SEO & Social Sharing: dynamic Open Graph (`og:image`) metadata per project, `sitemap.xml`, `robots.txt`, and clean page titles.
- [x] Add a clean, print/share-friendly **Project Summary / Resume-style View** (helpful for hackathons, science fairs, or summer programs).

**Exit Criteria:** Rich link previews work on WhatsApp/LinkedIn/X/Discord, media loads fast, and case studies read clearly.

---

## Phase 5: Quality Assurance, Accessibility & Performance Audit
**Goal:** Verify reliability across devices and slow mobile connections.

- [x] **Responsive & Cross-Browser Testing:** Tested 24 viewport/route combos (`360×740`, `430×932`, `768×1024`, `1280×800`) in headless Chrome with **0 horizontal overflow issues**. *(Manual spot-check in Firefox/Safari & real phone recommended post-deploy.)*
- [x] **Accessibility Audit:** Verified heading hierarchy, focus states, WCAG AA contrast (all 20 dark/light pairs >= `5.32:1`), ARIA roles/labels, and `alt` text. Lighthouse Accessibility = **100** across all 6 audited routes.
- [x] **Performance Audit:** Ran Lighthouse across all 6 routes (plus desktop presets). Achieved **A11y=100, BP=100, SEO=100, CLS=0** on every route; desktop `/` **Perf=99** (`FCP/LCP=0.3s`, `TBT=110ms`). Deferred Mermaid rendering (`IntersectionObserver` + `requestIdleCallback`), dropping mobile `/interests` TBT from `2,940ms` to `1,120ms`. *(Simulated mobile Perf `72–78` in low-CPU container `benchmarkIndex=390`; re-run PageSpeed Insights against the live Phase 6 URL and consider build-time Mermaid SVGs if mobile TBT needs further reduction.)*
- [x] **Privacy & Link Audit:** Confirmed zero phone numbers, addresses, or secrets in `src/`/`public/` (only guardian-monitored `vedcode0@gmail.com`) and verified all 5 external GitHub links return `HTTP 200`. *(Guardian `[TODO]` comment for full name vs. handle remains in `src/config/site.ts`.)*

**Exit Criteria:** Clean production build (`npm run build`), all Lighthouse targets met, and zero broken links.

---

## Phase 6: Deployment & Ongoing Maintenance Workflow
**Goal:** Ship to the public web and document a simple workflow for future updates.

- [ ] Connect GitHub repo to **Vercel** or **Cloudflare Pages** (Free Tier) and configure optional custom domain (HTTPS automatic).
- [ ] Add a privacy-friendly, cookie-less analytics tool (e.g., Vercel Web Analytics or Cloudflare Web Analytics) if desired.
- [x] Write a short `README.md` / **"How to Add a New Project in 5 Minutes"** guide for your nephew (copy template MDX -> add image -> push to GitHub -> auto-deploy).
- [ ] Post-launch review with your nephew and guardian; gather feedback and iterate on Phase 2+ enhancements (e.g., live browser Python/ML demo via Pyodide or Hugging Face embed).

**Exit Criteria:** Live public URL shared with family/friends/community, with automatic deploys on `git push`.
