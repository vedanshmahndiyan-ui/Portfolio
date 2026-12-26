# Technical Specification — Portfolio Website

> **Status:** Phase 0 Decisions Locked (Dark-first "Engineering Blueprint" theme, geometric monogram avatar, GitHub + guardian-monitored project email; ready for Phase 1 scaffolding).

---

## 1. Approved Tech Stack

The portfolio owner's core languages are **Python** and **JavaScript / TypeScript**. Since this is a content-first web showcase with occasional interactive demos, a **TypeScript-first web stack** paired with file-based content has been selected:

| Layer | Selected Choice | Rationale | Alternative Considered |
| :--- | :--- | :--- | :--- |
| **Framework** | **Next.js (App Router)** with TypeScript | Matches his JS/TS skillset, supports static generation (SSG) for speed, and easily adds React interactivity or API routes later for AI/ML demos. | **Astro + React Islands** (even lighter JS payload if zero backend routes are needed). |
| **Styling** | **Tailwind CSS** | Rapid iteration, consistent spacing/typography tokens, clean dark/light theme support. | CSS Modules / Vanilla CSS. |
| **Content Storage** | **Local MDX + TypeScript/JSON schemas** (validated with `zod`) | Zero database cost, version-controlled in Git, supports rich markdown + embedded code blocks & diagrams per project. | Headless CMS (overkill for a single student portfolio). |
| **Diagrams & Code** | **Mermaid.js** (build-time or SVG) + **Shiki / Rehype Pretty Code** | Ideal for System Design architectures, Electronics block diagrams, and Python/TS snippets. | Excalidraw SVGs exported statically. |
| **Icons & Motion** | **Lucide Icons** + **Framer Motion** (subtle, `prefers-reduced-motion` aware) | Clean engineering aesthetic without heavy animation overhead. | Pure CSS transitions. |
| **Hosting & CI** | **Vercel** or **Cloudflare Pages** (Free Tier) + GitHub Actions | Zero cost, automatic preview deployments per PR, global CDN edge caching. | GitHub Pages (static export). |

### Showcasing Non-Web Work (Python, AI/ML, Android, iOS, Electronics)
Because browsers only execute JS/WASM natively:
- **AI/ML & Python Projects:** Present architecture diagrams, model/dataset summaries, sample outputs, and links to GitHub / Google Colab / Hugging Face Spaces. Optionally embed lightweight browser demos later via **Pyodide** or an external Space iframe.
- **Android & iOS (Learning) Projects:** Showcase screen galleries/GIFs, build notes, architecture choices, and downloadable APK/TestFlight links (only if vetted).
- **Electronics Projects:** Include block/circuit diagrams, Bill of Materials (BOM), microcontroller/sensor specs, photos/short demo clips, and firmware repo links.

---

## 2. Information Architecture & Routes

| Route | Purpose |
| :--- | :--- |
| `/` | **Home:** Short hero intro, core focus areas (Electronics, AI/ML, System Design, Web & Mobile), 3–4 featured projects, and current learning highlights. |
| `/projects` | **Projects Index:** Filterable/searchable grid by **Domain** (`Web`, `CLI`, `Android`, `iOS`, `AI/ML`, `Electronics`, `System Design`), **Language** (`Python`, `TypeScript`, `JavaScript`, `HTML/CSS`, `Swift/Kotlin`, `C/C++`), and **Status** (`Shipped`, `Prototype`, `In Progress`, `Learning`). |
| `/projects/[slug]` | **Project Case Study:** Problem statement, system architecture/circuit diagram, tech stack, key challenges, outcomes/learnings, media gallery, and external links (GitHub, Live Demo, Video). |
| `/interests` (or `/lab`) | **Interests & Learning Lab:** Dedicated view for System Design notes, Electronics experiments, AI/ML explorations, and his active **iOS Learning Log**. |
| `/about` | **About & Skills:** Narrative bio (10th-standard builder in India), grouped skills & tools (without inflated percentage bars), and safe contact options. |

---

## 3. Content & Data Schema

All content lives under `src/content/` (or `content/`) and is validated at build time so malformed frontmatter fails fast.

### `Project` Frontmatter Schema (MDX)
```ts
export type Domain =
  | "web"
  | "cli"
  | "android"
  | "ios"
  | "ai-ml"
  | "electronics"
  | "system-design";

export type ProjectStatus = "shipped" | "prototype" | "in-progress" | "learning";

export interface ProjectMeta {
  slug: string;
  title: string;
  summary: string;            // 1-2 line hook for cards
  date: string;               // YYYY-MM
  featured: boolean;
  status: ProjectStatus;
  domains: Domain[];
  languages: string[];        // e.g., ["Python", "TypeScript"]
  technologies: string[];     // e.g., ["ESP32", "Next.js", "PyTorch"]
  coverImage?: string;        // Local asset path in /public/images/projects/
  links?: {
    github?: string;
    demo?: string;
    video?: string;
    docs?: string;
  };
  metricsOrHighlights?: string[]; // Concise factual takeaways
}
```

### `LabNote` / Interest Entry Schema (MDX)
Used for System Design breakdowns, Electronics logs, or iOS learning milestones:
- `slug`, `title`, `topic` (`system-design` | `electronics` | `ai-ml` | `ios` | `coding`), `date`, `summary`, `tags`.

### Site Profile Config (`src/config/site.ts`)
Centralized metadata (name/display handle, tagline, approved social links, SEO defaults) so personal info is managed in one place and never scattered across components.

---

## 4. Proposed Repository Structure

```text
portfolio/
├── GEMINI.md                 # High-level project context & agent guardrails
├── docs/
│   ├── TECHNICAL_SPEC.md     # This file: architecture, stack, schemas
│   └── PROJECT_PLAN.md       # Phased implementation roadmap
├── public/
│   └── images/               # Optimized project screenshots, circuit photos, OG image
├── src/
│   ├── app/                  # Routes (/, /projects, /projects/[slug], /interests, /about)
│   ├── components/           # Reusable UI (ProjectCard, FilterBar, DiagramBlock, Navbar, Footer)
│   ├── config/               # site.ts (bio, nav, approved links)
│   ├── content/
│   │   ├── projects/         # *.mdx project case studies
│   │   └── notes/            # *.mdx system design & learning notes
│   └── lib/                  # MDX loader, Zod schema validation, filter helpers
├── package.json
└── tsconfig.json
```

---

## 5. UI/UX & Engineering Quality Standards

- **Design Aesthetic:** Clean, modern "Maker / Systems Engineer" theme—**dark-first "Engineering Blueprint"** palette with a user-accessible **light mode toggle**, crisp typography (`Inter` or `Plus Jakarta Sans` + `JetBrains Mono` for code/tags), and subtle grid/blueprint accents nodding to Electronics & System Design without clutter.
- **Avatar / Identity Visual:** Geometric monogram or custom maker illustration (no unvetted personal portrait photos).
- **Honest Skill Representation:** Group skills by category (`Languages`, `Web & Mobile`, `AI/ML`, `Hardware & Electronics`, `Concepts`) and label proficiency honestly (`Core`, `Building With`, `Learning`) instead of arbitrary `%` bars.
- **Performance Targets:**
  - Lighthouse Performance, Accessibility, Best Practices, and SEO >= 95.
  - Optimized images (`next/image`, WebP/AVIF, explicit dimensions) and minimal client-side JS.
- **Accessibility:** Semantic landmarks (`main`, `nav`, `article`), keyboard-operable filters, visible focus rings, `alt` text for all hardware/app visuals, and `prefers-reduced-motion` support.
- **Privacy & Security (Minor Protection):**
  - No personal phone numbers, home/school addresses, or sensitive metadata in HTML, EXIF image tags (strip photo EXIF before committing!), or Git history.
  - Use a dedicated guardian-monitored public project email and GitHub profile (no raw personal email, phone number, or home/school info).
  - Strictly validate external URLs and avoid unsafe HTML injection in MDX rendering.
