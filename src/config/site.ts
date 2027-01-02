/**
 * Centralized site configuration, profile metadata, and navigation.
 *
 * PRIVACY GUARDRAIL (Minor Protection):
 * - Only include guardian-approved public details (display handle, public bio,
 *   GitHub profile, and a dedicated guardian-monitored project email).
 * - NEVER add home/school addresses, personal phone numbers, daily schedules,
 *   or unprotected personal contact details.
 *
 * TODO (Phase 0 -> Phase 2): Replace placeholder values marked with `[TODO]`
 * after nephew + guardian sign-off in `docs/PHASE0_DISCOVERY.md`.
 */

export type ThemeMode = "dark" | "light";

export const THEME_STORAGE_KEY = "portfolio-theme";

export type SkillLevel = "core" | "building-with" | "learning";

export interface NavItem {
  label: string;
  href: string;
}

export interface FocusArea {
  id: string;
  title: string;
  description: string;
  domainSlug: string;
}

export interface SkillGroup {
  category: string;
  items: {
    name: string;
    level: SkillLevel;
  }[];
}

export interface SiteConfig {
  /** Public display name or maker handle (e.g., "Aarav S." or "@handle") */
  name: string;
  /** Short monogram initials shown in the geometric avatar badge */
  monogram: string;
  /** Role / stage headline */
  tagline: string;
  /** Concise, authentic bio for hero & metadata */
  description: string;
  /** Guardian-approved public location label (keep country-level only) */
  locationLabel: string;
  /** Canonical production URL (update once deployed in Phase 6) */
  url: string;
  theme: {
    preset: "engineering-blueprint";
    defaultMode: ThemeMode;
    enableToggle: boolean;
  };
  avatar: {
    kind: "monogram";
    alt: string;
  };
  links: {
    /** Public GitHub profile URL */
    github: string;
    /** Dedicated guardian-monitored project email (never a personal phone/address) */
    projectEmail: string;
  };
  nav: NavItem[];
  focusAreas: FocusArea[];
  skills: SkillGroup[];
  currentlyLearning: {
    title: string;
    summary: string;
    href: string;
  };
}

export const siteConfig: SiteConfig = {
  // [TODO: Confirm with guardian whether to use full name, "Vedansh S.", or a maker handle]
  name: "Vedansh Singh",
  monogram: "VS",
  tagline: "Class 10 Builder — Python, Web Apps & Exploring Systems",
  description:
    "10th-standard student in India building projects in Python, HTML, CSS, and JavaScript while learning more about web apps, system design, and future hardware/mobile tracks.",
  locationLabel: "India",
  url: "https://my-portfolio-vedanshmahndiyan-7918.vercel.app",
  theme: {
    preset: "engineering-blueprint",
    defaultMode: "dark",
    enableToggle: true,
  },
  avatar: {
    kind: "monogram",
    alt: "Geometric maker monogram badge",
  },
  links: {
    github: "https://github.com/vedanshmahndiyan-ui",
    projectEmail: "mailto:vedcode0@gmail.com",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Learning Lab", href: "/interests" },
    { label: "About", href: "/about" },
  ],
  focusAreas: [
    {
      id: "web",
      title: "Web Development",
      description:
        "Building interactive browser-based apps with HTML, CSS, and JavaScript to sharpen front-end fundamentals.",
      domainSlug: "web",
    },
    {
      id: "cli",
      title: "Python & CLI Projects",
      description:
        "Writing terminal-based programs, simulations, and small tools to strengthen core programming logic.",
      domainSlug: "cli",
    },
    {
      id: "system-design",
      title: "System Design (Exploring)",
      description:
        "Studying how real-world apps and larger systems are structured behind the scenes.",
      domainSlug: "system-design",
    },
    {
      id: "electronics-and-more",
      title: "Electronics, AI/ML & Mobile (Up Next)",
      description:
        "Planned hands-on tracks for microcontrollers, applied Python ML, and mobile apps as I keep building.",
      domainSlug: "electronics",
    },
  ],
  skills: [
    {
      category: "Languages",
      items: [
        { name: "Python", level: "core" },
        { name: "JavaScript", level: "building-with" },
        { name: "HTML & CSS", level: "building-with" },
        { name: "TypeScript", level: "learning" },
        { name: "Swift", level: "learning" },
      ],
    },
    {
      category: "Domains & Platforms",
      items: [
        { name: "CLI & Terminal Programs", level: "building-with" },
        { name: "Web Development (HTML / CSS / JS)", level: "building-with" },
        { name: "React / Next.js", level: "learning" },
        { name: "Electronics & Embedded Sensors", level: "learning" },
        { name: "Applied AI / ML", level: "learning" },
        { name: "iOS App Development", level: "learning" },
      ],
    },
    {
      category: "Engineering Concepts",
      items: [
        { name: "Git & GitHub", level: "building-with" },
        { name: "Problem Solving & Logic", level: "building-with" },
        { name: "System Design & Architecture", level: "learning" },
      ],
    },
  ],
  currentlyLearning: {
    title: "TypeScript, Next.js & Stronger Web Fundamentals",
    summary:
      "Moving from Python scripts and vanilla HTML/CSS/JS prototypes into structured web apps, while planning future dives into system design, electronics, and mobile development.",
    href: "/interests",
  },
};
