"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

interface MermaidDiagramProps {
  chart: string;
}

export function MermaidDiagram({ chart }: MermaidDiagramProps) {
  const { theme } = useTheme();
  const rawId = useId();
  const diagramId = `mermaid-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const figureRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    if (shouldRender) return;
    const node = figureRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setShouldRender(true);
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldRender]);

  useEffect(() => {
    if (!shouldRender) return;
    let cancelled = false;
    let idleHandle: number | null = null;
    let timeoutHandle: ReturnType<typeof setTimeout> | null = null;

    async function renderChart() {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: theme === "dark" ? "dark" : "default",
          fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
          themeVariables:
            theme === "dark"
              ? {
                  background: "#0f192b",
                  primaryColor: "#14223a",
                  primaryTextColor: "#e6eefb",
                  primaryBorderColor: "#38bdf8",
                  lineColor: "#93a4c3",
                  secondaryColor: "#0f192b",
                  tertiaryColor: "#0a111f",
                }
              : {
                  background: "#ffffff",
                  primaryColor: "#eef3fa",
                  primaryTextColor: "#0f1b2d",
                  primaryBorderColor: "#0369a1",
                  lineColor: "#4b5d79",
                  secondaryColor: "#f4f7fb",
                  tertiaryColor: "#e2eaf5",
                },
        });

        const uniqueRenderId = `${diagramId}-${theme}`;
        const { svg } = await mermaid.render(uniqueRenderId, chart.trim());

        if (!cancelled && containerRef.current) {
          containerRef.current.innerHTML = svg;
          const svgEl = containerRef.current.querySelector("svg");
          if (svgEl) {
            if (!svgEl.getAttribute("role")) {
              svgEl.setAttribute("role", "img");
            }
            if (
              !svgEl.getAttribute("aria-label") &&
              !svgEl.getAttribute("aria-labelledby") &&
              !svgEl.querySelector("title")
            ) {
              svgEl.setAttribute("aria-label", "Architecture or flow diagram");
            }
          }
          setErrorMessage(null);
          setRendered(true);
        }
      } catch (err) {
        if (!cancelled) {
          setErrorMessage(
            err instanceof Error ? err.message : "Unable to render diagram.",
          );
          setRendered(false);
        }
      }
    }

    if (typeof window.requestIdleCallback === "function") {
      idleHandle = window.requestIdleCallback(
        () => {
          void renderChart();
        },
        { timeout: 1200 },
      );
    } else {
      timeoutHandle = setTimeout(() => {
        void renderChart();
      }, 100);
    }

    return () => {
      cancelled = true;
      if (
        idleHandle !== null &&
        typeof window.cancelIdleCallback === "function"
      ) {
        window.cancelIdleCallback(idleHandle);
      }
      if (timeoutHandle !== null) {
        clearTimeout(timeoutHandle);
      }
    };
  }, [shouldRender, chart, theme, diagramId]);

  if (errorMessage) {
    return (
      <figure className="border-border bg-surface my-6 rounded-xl border p-4">
        <p className="text-ink-muted mb-2 font-mono text-xs">
          Diagram failed to render ({errorMessage})
        </p>
        <pre className="text-ink overflow-x-auto font-mono text-xs">
          <code>{chart.trim()}</code>
        </pre>
      </figure>
    );
  }

  return (
    <figure
      ref={figureRef}
      className="border-border bg-surface my-6 overflow-x-auto rounded-xl border p-4"
    >
      <div
        ref={containerRef}
        className={`flex min-h-20 justify-center [&_svg]:h-auto [&_svg]:max-w-full ${
          rendered ? "opacity-100" : "opacity-50"
        } transition-opacity`}
      />
      {!rendered && (
        <p className="text-ink-muted mt-2 text-center font-mono text-xs">
          Rendering diagram...
        </p>
      )}
    </figure>
  );
}
