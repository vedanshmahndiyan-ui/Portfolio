# Phase 0 — Discovery, Privacy Sign-Off & Content Workbook

This document captures the locked-in Phase 0 decisions and provides ready-to-fill drafts for your nephew and his guardian before application code and MDX content are finalized.

---

## 1. Locked-In Technical & Design Decisions

| Decision | Selected Option | Notes |
| :--- | :--- | :--- |
| **Tech Stack** | Next.js (App Router) + TypeScript + Tailwind CSS + MDX | Validated with `zod` (`docs/TECHNICAL_SPEC.md`). |
| **Visual Theme** | **Dark-first "Engineering Blueprint"** with Light toggle | Configured in `src/config/site.ts` (`defaultMode: "dark"`). |
| **Profile Visual** | **Geometric monogram / custom maker illustration** | Avoids exposing unvetted personal portrait photos. |
| **Safe Contact** | **GitHub + dedicated guardian-monitored project email** | No personal phone number, address, or raw personal email. |

---

## 2. Profile & Minor Privacy Sign-Off (Guardian + Nephew)

Fill in the fields below and copy the approved values into [`src/config/site.ts`](../src/config/site.ts):

- **Public Display Name or Handle:** `Vedansh Singh` *(guardian review: confirm full name vs. `Vedansh S.` or a maker handle)*
- **2-Letter Monogram Initials:** `VS`
- **Short Bio (1–2 sentences):** `Class 10 student in India building projects in Python, HTML, CSS, and JavaScript while learning more about web apps and software engineering.` *(edit to match your voice)*
- **Public GitHub Profile URL:** `https://github.com/vedanshmahndiyan-ui`
- **Primary Projects Repository URL:** `https://github.com/vedanshmahndiyan-ui/my_repository`
- **Dedicated Project Email (Guardian-Monitored):** `vedcode0@gmail.com`
- **Public Location Label:** `India` *(keep country-level only)*

### Mandatory Privacy Checklist (Verify Before Any Commit)
- [x] No home address, school name/address, or daily schedule anywhere in text, code, or metadata.
- [x] No personal phone number or unprotected personal email in site content or metadata.
- [x] Switch local Git commit email to your GitHub `@users.noreply.github.com` address before pushing publicly (currently uses a personal email in local history).
- [x] All hardware/app screenshots and photos have EXIF/GPS metadata stripped before placing in `public/images/` (see `public/images/README.md`).
- [x] All GitHub repositories linked are public-safe and free of secrets/API keys.

---

## 3. Initial Project Inventory (4 Current Projects + 2 Planned Tracks)

Each outline maps directly to the `ProjectMeta` schema in [`docs/TECHNICAL_SPEC.md`](./TECHNICAL_SPEC.md). Replace `[TODO]` fields with real project details as you gather them.

### Project 1 — Python CLI (`prototype`)
```yaml
slug: "gamblers-dream"
title: "The Gambler's Dream"
summary: "A Python CLI slot-machine simulation about the ups and downs of gambling. Built purely for fun and coding practice—not intended to promote gambling or offend anyone."
date: "2025-09"
featured: true
status: "prototype"
domains: ["cli"]
languages: ["Python"]
technologies: ["Python standard library"] # Replace with specific libraries if used
coverImage: "/images/projects/gamblers-dream-cover.webp" # Optional
links:
  github: "https://github.com/vedanshmahndiyan-ui/my_repository/blob/main/slot_machine_days.py"
metricsOrHighlights:
  - "[TODO: Key feature, e.g., game loop, balance tracking, or random probability logic]"
```
- **Case Study Notes to Fill:** Problem -> Program Flow / Game Logic -> Key Implementation Choice -> What I Learned.

---

### Project 2 — HTML/JS Web App (`prototype`)
```yaml
slug: "the-time-waste-project"
title: "The Time Waste Project"
summary: "A small web app built to test and practice my HTML and JavaScript skills."
date: "2026-10"
featured: true
status: "prototype"
domains: ["web"]
languages: ["HTML", "JavaScript"] # Add "CSS" if used
technologies: ["Vanilla JS"]
coverImage: "/images/projects/time-waste-project-cover.webp" # Optional
links:
  github: "https://github.com/vedanshmahndiyan-ui/my_repository/tree/main/The%20Time%20waste%20Project"
  video: "[TODO: Optional scrubbed screen-recording link]"
metricsOrHighlights:
  - "[TODO: Key interactive feature or JS concept practiced]"
```
- **Case Study Notes to Fill:** App Goal -> Page Flow & Logic -> Challenges in the Browser -> Learnings.

---

### Project 3 — To-Do List App (Python) (`prototype`)
```yaml
slug: "todo-list-python"
title: "To-Do List App (Python)"
summary: "A task manager app built to improve my Python skills."
date: "2026-07"
featured: false # Set to true if you want it featured on the home page
status: "prototype" # Or "learning" if still actively experimenting
domains: ["cli"] # Change to ["web"] if it runs in a browser (e.g., Flask)
languages: ["Python"]
technologies: ["Python standard library"] # Update if using Flask, Tkinter, etc.
coverImage: "/images/projects/todo-list-python-cover.webp" # Optional
links:
  github: "https://github.com/vedanshmahndiyan-ui/my_repository/tree/main/to-do_list_app"
metricsOrHighlights:
  - "[TODO: e.g., Add, view, and delete tasks using Python]"
```
- **Case Study Notes to Fill:** App Goal -> Data Structure & Task Flow -> Challenges Solved -> Next Improvement.

---

### Project 4 — To-Do List App (JS) (`prototype`)
```yaml
slug: "todo-list-js"
title: "To-Do List App (JS)"
summary: "A browser-based rebuild of my To-Do List app using HTML, CSS, and JavaScript."
date: "2026-10"
featured: true # Set to false if you don't want it featured on the home page
status: "prototype"
domains: ["web"]
languages: ["HTML", "CSS", "JavaScript"]
technologies: ["Vanilla JS"]
coverImage: "/images/projects/todo-list-js-cover.webp" # Optional
links:
  github: "https://github.com/vedanshmahndiyan-ui/my_repository/tree/main/to-do%20list%5Bjs%5D"
metricsOrHighlights:
  - "Rebuilt the Python To-Do concept for the browser to compare logic and UI handling"
```
- **Case Study Notes to Fill:** Why Rebuild in JS -> Python vs. Browser UI Approach -> Key DOM/State Details -> What I Learned.

---

### Project 5 — Electronics & Hardware Build *(Planned / Not Built Yet)*
> Status: I haven't built any yet. Keep this template ready for the first microcontroller or sensor build.
```yaml
slug: "[TODO-electronics-project-slug]"
title: "[TODO: Hardware / Microcontroller Build Title]"
summary: "[TODO: 1–2 line summary of the circuit, sensors, and behavior]"
date: "2026-XX"
featured: false
status: "learning"
domains: ["electronics"]
languages: ["C++", "Python"]
technologies: ["[TODO: e.g., ESP32 / Arduino, DHT22, OLED, MQTT]"]
coverImage: "/images/projects/[TODO-electronics-cover].webp"
links:
  github: "https://github.com/[TODO-user]/[TODO-repo]"
  video: "[TODO: Optional short desk-demo clip]"
metricsOrHighlights:
  - "[TODO: Bill of Materials (BOM) count, power/sensor reading note]"
```
- **Case Study Notes to Fill:** Goal -> Block Diagram & BOM -> Wiring/Firmware -> Hardware Debugging Lessons.
- **Privacy Check:** Confirm desk/breadboard photos contain no visible personal papers, faces, or EXIF GPS tags.

---

### Project 6 — System Design Breakdown *(Planned / Not Built Yet)*
> Status: I haven't built any yet. Keep this template ready for the first architecture breakdown.
```yaml
slug: "[TODO-system-design-slug]"
title: "[TODO: System Design Case Study Title, e.g. Designing a URL Shortener / Telemetry Pipeline]"
summary: "[TODO: 1–2 line summary of the architecture studied or prototyped]"
date: "2026-XX"
featured: false
status: "learning"
domains: ["system-design"]
languages: ["Python", "TypeScript"]
technologies: ["Mermaid", "[TODO: e.g., Redis, PostgreSQL, WebSockets]"]
coverImage: "/images/projects/[TODO-sysdesign-cover].webp"
links:
  github: "https://github.com/[TODO-user]/[TODO-repo]"
metricsOrHighlights:
  - "Includes Mermaid architecture diagram and trade-off analysis"
```
- **Case Study Notes to Fill:** Requirements & Scale Assumptions -> Architecture Diagram -> Bottlenecks & Trade-offs -> What I Learned.

---

## 4. Starter Learning Lab Note Outline (`LabNote`)

For `/interests` (maps to `LabNote` schema in `docs/TECHNICAL_SPEC.md`) — think of a `LabNote` as a short dev diary post about something you learned, tested, or compared while coding:
```yaml
slug: "todo-list-python-vs-js"
title: "Rebuilding My To-Do List App: Python vs. JavaScript"
topic: "coding" # system-design | electronics | ai-ml | ios | coding
date: "2026-10"
summary: "What changed when I rebuilt the same To-Do app from Python into HTML, CSS, and JavaScript."
tags: ["python", "javascript", "web"]
```
