import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import type { CommandItem } from "@/components/CommandPalette";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { THEME_STORAGE_KEY, ThemeProvider } from "@/components/ThemeProvider";
import { siteConfig } from "@/config/site";
import {
  DOMAIN_LABELS,
  getAllLabNotes,
  getAllProjects,
  TOPIC_LABELS,
} from "@/lib/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  keywords: [
    "portfolio",
    "student builder",
    "Python",
    "JavaScript",
    "TypeScript",
    "Web Development",
    "System Design",
    "Electronics",
    "AI/ML",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
};

function buildSearchItems(): CommandItem[] {
  const pageItems: CommandItem[] = [
    ...siteConfig.nav.map((item) => ({
      id: `page:${item.href}`,
      kind: "page" as const,
      title: item.label,
      description: `Open ${item.label} page`,
      href: item.href,
    })),
    {
      id: "page:/summary",
      kind: "page",
      title: "Project Summary (Print / PDF)",
      description: "Resume-style overview for hackathons and science fairs",
      href: "/summary",
      keywords: ["resume", "cv", "print", "pdf", "summary"],
    },
  ];

  const projectItems: CommandItem[] = getAllProjects().map(({ meta }) => ({
    id: `project:${meta.slug}`,
    kind: "project",
    title: meta.title,
    description: meta.summary,
    href: `/projects/${meta.slug}`,
    meta: meta.domains.map((domain) => DOMAIN_LABELS[domain]).join(" · "),
    keywords: [...meta.languages, ...meta.technologies, meta.status, meta.date],
  }));

  const noteItems: CommandItem[] = getAllLabNotes().map(({ meta }) => ({
    id: `note:${meta.slug}`,
    kind: "note",
    title: meta.title,
    description: meta.summary,
    href: `/interests#${meta.slug}`,
    meta: TOPIC_LABELS[meta.topic],
    keywords: [...meta.tags, meta.date],
  }));

  return [...projectItems, ...noteItems, ...pageItems];
}

const themeInitScript = `
(function () {
  try {
    var stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    var mode = stored === "light" || stored === "dark" ? stored : "${siteConfig.theme.defaultMode}";
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {
    if ("${siteConfig.theme.defaultMode}" === "dark") {
      document.documentElement.classList.add("dark");
    }
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const searchItems = buildSearchItems();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${
        siteConfig.theme.defaultMode === "dark" ? "dark" : ""
      }`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="bg-accent text-canvas sr-only rounded-md px-3 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 print:hidden"
          >
            Skip to main content
          </a>
          <Navbar searchItems={searchItems} />
          <main
            id="main-content"
            className="blueprint-grid flex-1 print:bg-none"
          >
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
