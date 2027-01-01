import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import {
  DOMAIN_LABELS,
  getAllProjects,
  getProjectBySlug,
  STATUS_LABELS,
} from "@/lib/content";

export const alt = "Project case study preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProjects().map(({ meta }) => ({ slug: meta.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  const title = project?.meta.title ?? siteConfig.name;
  const summary = project?.meta.summary ?? siteConfig.description;
  const domains = project
    ? project.meta.domains.map((domain) => DOMAIN_LABELS[domain])
    : ["Project"];
  const status = project ? STATUS_LABELS[project.meta.status] : "Build";
  const date = project?.meta.date ?? "";
  const languages = project?.meta.languages ?? [];

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px",
        backgroundColor: "#0a111f",
        backgroundImage:
          "linear-gradient(to right, rgba(56, 189, 248, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.08) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        color: "#e6eefb",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {domains.map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "8px 18px",
                borderRadius: "9999px",
                border: "1px solid rgba(56, 189, 248, 0.5)",
                backgroundColor: "rgba(56, 189, 248, 0.14)",
                color: "#38bdf8",
                fontSize: "18px",
              }}
            >
              {label}
            </div>
          ))}
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #1e2e4a",
              backgroundColor: "#0f192b",
              color: "#93a4c3",
              fontSize: "18px",
            }}
          >
            {status}
          </div>
        </div>

        {date ? (
          <div
            style={{
              display: "flex",
              color: "#93a4c3",
              fontSize: "20px",
            }}
          >
            {date}
          </div>
        ) : (
          <div style={{ display: "flex" }} />
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "60px",
            fontWeight: 700,
            letterSpacing: "-1.5px",
            lineHeight: 1.12,
            color: "#e6eefb",
          }}
        >
          {title}
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: "1000px",
            fontSize: "24px",
            lineHeight: 1.45,
            color: "#93a4c3",
          }}
        >
          {summary}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {languages.map((lang) => (
            <div
              key={lang}
              style={{
                display: "flex",
                padding: "8px 16px",
                borderRadius: "10px",
                border: "1px solid #1e2e4a",
                backgroundColor: "#0f192b",
                color: "#e6eefb",
                fontSize: "18px",
              }}
            >
              {lang}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "10px",
              border: "1.5px solid rgba(56, 189, 248, 0.55)",
              backgroundColor: "#0f192b",
              color: "#38bdf8",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            {siteConfig.monogram}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              fontWeight: 600,
              color: "#e6eefb",
            }}
          >
            {siteConfig.name}
          </div>
        </div>
      </div>
    </div>,
    size,
  );
}
