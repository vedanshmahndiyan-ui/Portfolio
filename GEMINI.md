# Nephew's Technical Portfolio — Project Context & Guidelines

## 1. Project Overview
This repository holds the personal portfolio website for a **10th-standard student in India** who builds software and hardware projects and wants to share his work, experiments, and technical curiosity with the world.

### Subject Profile
- **Stage:** Class 10 student (India) — authentic young maker/engineer voice, balancing schoolwork and hands-on building.
- **Core Languages:** Python, JavaScript / TypeScript.
- **Domains & Interests:**
  - **Electronics & Hardware** (circuits, microcontrollers, sensors, tinkering)
  - **AI / ML** (Python-based ML experiments, applied AI projects)
  - **System Design** (understanding how scalable systems work, architecture diagrams, technical notes)
  - **Web Development** (websites & web apps)
  - **Mobile Development** (Android apps built; currently learning iOS app development)

### Primary Goals
1. **Showcase Projects Clearly:** Present real builds across Web, Mobile (Android / iOS learning), AI/ML, and Electronics with context on *what* was built, *how* it works, and *what* was learned.
2. **Reflect Technical Depth & Curiosity:** Highlight system design thinking, architecture breakdowns, and engineering notes—not just a static list of links.
3. **Separate "Built" from "Learning":** Honestly distinguish completed/shipped projects from active learning tracks (e.g., iOS development) and experiments.
4. **Low-Friction Updates:** Adding a new project or technical note should only require editing structured content files (no heavy CMS or database maintenance during exam seasons).

---

## 2. Core Functional & Non-Functional Requirements

### Functional Requirements
- **Home / Landing Page:** Clear introduction, focus areas, featured projects, and quick navigation.
- **Projects Hub & Case Studies:** Filterable by domain (`Web`, `Android`, `iOS`, `AI/ML`, `Electronics`, `System Design`) and language/stack (`Python`, `TypeScript`, `JavaScript`, etc.), with dedicated detail pages supporting architecture diagrams, demos/videos, and repo links.
- **Interests & Learning Lab ("Now" / Topics):** Dedicated section capturing technical interests, System Design explorations, and current learning (e.g., iOS development).
- **About & Contact:** Short bio, skills/tools overview, and safe contact/social links (GitHub, project email, etc.).

### Non-Functional & Guardrail Requirements
- **Minor Privacy & Safety (Strict):** Because the portfolio owner is a 10th-standard student, **never** include sensitive personal details in code, sample data, or metadata (no home address, personal phone number, daily schedule, or unprotected personal contact info). Use parent/guardian-approved public handles and a dedicated project email or protected contact mechanism.
- **Performance & Accessibility:** Fast initial load (ideal on Indian mobile networks), responsive across mobile and desktop, keyboard-accessible, and semantic HTML.
- **Zero/Low-Cost Hosting:** Prefer static or edge-deployable output with no paid backend dependencies required at launch.
- **Editorial Tone:** Curious, humble, technical, and clear. Avoid corporate buzzwords ("synergy", "10x rockstar") or exaggerated claims.

---

## 3. Documentation Map (Keep `GEMINI.md` Lean)
Detailed technical architecture, schemas, and implementation plans live in separate documents under `docs/` so this file stays concise and focused on evergreen rules:

- **Technical Architecture & Specs:** [docs/TECHNICAL_SPEC.md](./docs/TECHNICAL_SPEC.md)
- **Phased Implementation Plan:** [docs/PROJECT_PLAN.md](./docs/PROJECT_PLAN.md)

> **Agent Rule:** Read `docs/TECHNICAL_SPEC.md` before making architectural, stack, or schema changes, and consult `docs/PROJECT_PLAN.md` when picking up or tracking implementation milestones. Keep `GEMINI.md` limited to high-level requirements, constraints, and repo conventions.

---

## 4. Repository & Working Conventions
- Confirm stack decisions in `docs/TECHNICAL_SPEC.md` before scaffolding application code.
- Keep project content structured and decoupled from UI components so non-UI updates (adding projects, updating bio) are trivial.
- Do not commit secrets, API keys, or private personal data.
- Maintain clean TypeScript types and verify builds/lint checks after code changes.
