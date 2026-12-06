# Detailed Project Plan — Portfolio Website

This plan breaks the implementation into **6 structured phases**, designed so the portfolio can ship quickly with real projects and then grow incrementally as your nephew builds more in Electronics, AI/ML, System Design, Web, Android, and iOS.

---

## Phase 0: Discovery, Content Gathering & Safety Sign-Off
**Goal:** Gather real project material and confirm visual/technical preferences before writing UI code.

- [ ] **Profile & Privacy Review (Guardian + Nephew):**
  - Confirm public display name/handle, avatar or illustration, short bio, and approved contact links (e.g., GitHub, project email).
  - Verify no sensitive personal details (school address, phone number, private photos with EXIF GPS data) will be included.
- [ ] **Project Inventory (Aim for 4–6 strong initial items across domains):**
  - **Web / JS / TS:** 1–2 websites or web apps (repo + live URL or screenshots).
  - **Android / Mobile:** 1–2 Android apps (screenshots/screen recording + GitHub/APK notes) + 1 "Currently Learning iOS" entry.
  - **AI/ML (Python):** 1–2 ML/AI projects (problem, model/approach, sample output/Colab/GitHub).
  - **Electronics / System Design:** 1–2 hardware builds (circuit photo, components used, block diagram) or system design breakdowns.
- [x] **Stack Sign-Off:**
  - Confirmed `Next.js (App Router) + TypeScript + Tailwind CSS + MDX` (per `docs/TECHNICAL_SPEC.md`).
- [ ] **Visual Theme Preference:**
  - Pick default color theme preference (e.g., Dark-first "Engineering Blueprint" with Light toggle).

**Exit Criteria:** Approved `site.ts` profile draft, folder of scrubbed screenshots/photos, and 4–6 project outlines ready.

---

## Phase 1: Repository Setup & Core Foundation
**Goal:** Scaffold a clean, type-safe project skeleton with automated quality checks.

- [ ] Initialize Git repository (`.gitignore` excluding `.env*`, build artifacts, OS files).
- [ ] Scaffold **Next.js (App Router) + TypeScript + Tailwind CSS**.
- [ ] Configure tooling: ESLint, Prettier, strict TypeScript (`strict: true`), and Tailwind typography plugin.
- [ ] Set up design tokens: fonts (`Inter` / `Plus Jakarta Sans` + `JetBrains Mono`), light/dark theme provider, and responsive layout shell (`Navbar`, `Footer`, `Container`).
- [ ] Implement `src/config/site.ts` for centralized bio, navigation, and approved social links.

**Exit Criteria:** App runs locally with zero lint/type errors, responsive header/footer, and working dark/light theme toggle.

---

## Phase 2: Content Engine & Schema Validation
**Goal:** Build the MDX content pipeline so adding new projects/notes is effortless.

- [ ] Define `ProjectMeta` and `LabNote` schemas using `zod` in `src/lib/content.ts`.
- [ ] Configure MDX rendering with syntax highlighting (Python, TypeScript, Swift/Kotlin, C++) and Mermaid diagram support for System Design & Electronics block diagrams.
- [ ] Add build-time validation so missing required frontmatter fields or broken slug formats fail loudly.
- [ ] Create 2–3 starter template MDX files (e.g., 1 AI/ML Python project, 1 Electronics build, 1 Web/Android project) using verified content from Phase 0.

**Exit Criteria:** MDX files load cleanly at build time with validated metadata, syntax-highlighted code blocks, and rendered diagrams.

---

## Phase 3: Core Pages & Interactive Project Filtering
**Goal:** Implement the complete user-facing experience across all primary routes.

- [ ] **Home (`/`):**
  - Hero section communicating who he is (10th-standard builder in India) and what he works on.
  - Focus Areas grid (`Electronics`, `AI / ML`, `System Design`, `Web & Mobile`).
  - Featured Projects section (top 3–4 builds) + "Currently Learning" callout (iOS development).
- [ ] **Projects Hub (`/projects`):**
  - Interactive filter bar by **Domain**, **Language** (`Python`, `JS/TS`, etc.), and **Status** (`Shipped`, `Prototype`, `Learning`).
  - URL query-param sync (`?domain=ai-ml`) so filtered views are shareable.
- [ ] **Project Case Study (`/projects/[slug]`):**
  - Metadata header (role/date/status/stack badges/GitHub & demo buttons).
  - Structured body: Problem -> Architecture/Circuit -> Implementation -> Challenges & Learnings.
  - Next/Previous project navigation.
- [ ] **Interests & Learning Lab (`/interests`):**
  - Curated notes on System Design topics, Electronics experiments, and an iOS Learning Tracker.
- [ ] **About & Contact (`/about`):**
  - Story/background, categorized skills (`Core`, `Building With`, `Learning`), and safe contact links/form.

**Exit Criteria:** All routes navigate cleanly, filters work smoothly on desktop and mobile, and all Phase 0 projects are published.

---

## Phase 4: Technical Polish, Media & Showcases
**Goal:** Elevate the engineering craft so the site itself reflects his technical ability.

- [ ] Optimize all images/GIFs (`next/image`, responsive sizes, clean aspect ratios) and strip EXIF metadata from any hardware/desk photos.
- [ ] Add interactive polish: keyboard shortcuts or command-palette search (optional `Cmd+K` for projects/notes), copy-to-clipboard on code snippets, and smooth reduced-motion-safe transitions.
- [ ] Configure SEO & Social Sharing: dynamic Open Graph (`og:image`) metadata per project, `sitemap.xml`, `robots.txt`, and clean page titles.
- [ ] Add a clean, print/share-friendly **Project Summary / Resume-style View** (helpful for hackathons, science fairs, or summer programs).

**Exit Criteria:** Rich link previews work on WhatsApp/LinkedIn/X/Discord, media loads fast, and case studies read clearly.

---

## Phase 5: Quality Assurance, Accessibility & Performance Audit
**Goal:** Verify reliability across devices and slow mobile connections.

- [ ] **Responsive & Cross-Browser Testing:** Test mobile viewports (360px–430px), tablet, and desktop in Chrome/Firefox/Safari.
- [ ] **Accessibility Audit:** Verify keyboard navigation, focus states, heading hierarchy, color contrast (WCAG AA), and `alt` text on every image/diagram.
- [ ] **Performance Audit:** Run Lighthouse checks targeting >= 95 across Performance, Accessibility, Best Practices, and SEO.
- [ ] **Privacy & Link Audit:** Confirm zero sensitive personal info in DOM/source/metadata and verify all external GitHub/demo links resolve without 404s.

**Exit Criteria:** Clean production build (`npm run build`), all Lighthouse targets met, and zero broken links.

---

## Phase 6: Deployment & Ongoing Maintenance Workflow
**Goal:** Ship to the public web and document a simple workflow for future updates.

- [ ] Connect GitHub repo to **Vercel** or **Cloudflare Pages** (Free Tier) and configure optional custom domain (HTTPS automatic).
- [ ] Add a privacy-friendly, cookie-less analytics tool (e.g., Vercel Web Analytics or Cloudflare Web Analytics) if desired.
- [ ] Write a short `README.md` / **"How to Add a New Project in 5 Minutes"** guide for your nephew (copy template MDX -> add image -> push to GitHub -> auto-deploy).
- [ ] Post-launch review with your nephew and guardian; gather feedback and iterate on Phase 2+ enhancements (e.g., live browser Python/ML demo via Pyodide or Hugging Face embed).

**Exit Criteria:** Live public URL shared with family/friends/community, with automatic deploys on `git push`.
