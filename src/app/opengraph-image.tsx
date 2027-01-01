import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "68px",
              height: "68px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: "16px",
              border: "2px solid rgba(56, 189, 248, 0.55)",
              backgroundColor: "#0f192b",
              color: "#38bdf8",
              fontSize: "28px",
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            {siteConfig.monogram}
          </div>
          <div
            style={{
              display: "flex",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid #1e2e4a",
              backgroundColor: "#0f192b",
              color: "#38bdf8",
              fontSize: "18px",
            }}
          >
            engineering-blueprint // portfolio
          </div>
        </div>

        <div
          style={{
            display: "flex",
            color: "#93a4c3",
            fontSize: "20px",
          }}
        >
          {siteConfig.locationLabel}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "64px",
            fontWeight: 700,
            letterSpacing: "-1.5px",
            lineHeight: 1.1,
            color: "#e6eefb",
          }}
        >
          {siteConfig.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "28px",
            fontWeight: 500,
            color: "#38bdf8",
          }}
        >
          {siteConfig.tagline}
        </div>
        <div
          style={{
            display: "flex",
            maxWidth: "960px",
            fontSize: "22px",
            lineHeight: 1.45,
            color: "#93a4c3",
          }}
        >
          {siteConfig.description}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        {[
          "Python",
          "JavaScript",
          "HTML & CSS",
          "TypeScript",
          "System Design",
        ].map((label) => (
          <div
            key={label}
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
            {label}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
