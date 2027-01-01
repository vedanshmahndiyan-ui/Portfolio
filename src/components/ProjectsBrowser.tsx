"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search } from "lucide-react";
import { useCallback, useMemo } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import {
  DOMAIN_LABELS,
  STATUS_LABELS,
  type Domain,
  type ProjectMeta,
  type ProjectStatus,
} from "@/lib/content-types";

interface ProjectsBrowserProps {
  projects: ProjectMeta[];
}

export function ProjectsBrowser({ projects }: ProjectsBrowserProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeDomain = searchParams.get("domain") ?? "";
  const activeLanguage = searchParams.get("lang") ?? "";
  const activeStatus = searchParams.get("status") ?? "";
  const activeQuery = searchParams.get("q") ?? "";

  const availableDomains = useMemo<Domain[]>(() => {
    const set = new Set<Domain>();
    projects.forEach((p) => p.domains.forEach((d) => set.add(d)));
    return Array.from(set).sort();
  }, [projects]);

  const availableLanguages = useMemo<string[]>(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.languages.forEach((l) => set.add(l)));
    return Array.from(set).sort();
  }, [projects]);

  const availableStatuses = useMemo<ProjectStatus[]>(() => {
    const set = new Set<ProjectStatus>();
    projects.forEach((p) => set.add(p.status));
    return Array.from(set).sort();
  }, [projects]);

  const updateParam = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(searchParams.toString());
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
      const queryString = next.toString();
      router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams],
  );

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const filteredProjects = useMemo(() => {
    const needle = activeQuery.trim().toLowerCase();
    return projects.filter((project) => {
      if (activeDomain && !project.domains.includes(activeDomain as Domain)) {
        return false;
      }
      if (activeLanguage && !project.languages.includes(activeLanguage)) {
        return false;
      }
      if (activeStatus && project.status !== activeStatus) {
        return false;
      }
      if (needle) {
        const haystack = [
          project.title,
          project.summary,
          ...project.languages,
          ...project.technologies,
          ...project.domains,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(needle)) {
          return false;
        }
      }
      return true;
    });
  }, [projects, activeDomain, activeLanguage, activeStatus, activeQuery]);

  const hasFilters = Boolean(
    activeDomain || activeLanguage || activeStatus || activeQuery,
  );

  return (
    <div className="mt-10 space-y-6">
      <div className="border-border bg-surface space-y-5 rounded-xl border p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search
              className="text-ink-muted pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <input
              id="project-search"
              type="search"
              value={activeQuery}
              onChange={(event) => updateParam("q", event.target.value)}
              placeholder="Search title, stack, or keyword..."
              className="border-border bg-canvas text-ink placeholder:text-ink-muted focus-visible:border-accent focus-visible:ring-accent w-full rounded-lg border py-2 pr-3 pl-9 text-sm focus-visible:ring-2 focus-visible:outline-none"
            />
          </div>

          <div className="flex items-center gap-3">
            <p
              aria-live="polite"
              className="text-ink-muted font-mono text-xs whitespace-nowrap"
            >
              Showing {filteredProjects.length} of {projects.length}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="border-border bg-surface-raised text-ink hover:border-border-strong focus-visible:ring-accent inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <FilterRow
            label="Domain"
            allActive={!activeDomain}
            onSelectAll={() => updateParam("domain", "")}
            items={availableDomains.map((domain) => ({
              value: domain,
              label: DOMAIN_LABELS[domain],
              active: activeDomain === domain,
              onSelect: () =>
                updateParam("domain", activeDomain === domain ? "" : domain),
            }))}
          />
          <FilterRow
            label="Language"
            allActive={!activeLanguage}
            onSelectAll={() => updateParam("lang", "")}
            items={availableLanguages.map((lang) => ({
              value: lang,
              label: lang,
              active: activeLanguage === lang,
              onSelect: () =>
                updateParam("lang", activeLanguage === lang ? "" : lang),
            }))}
          />
          <FilterRow
            label="Status"
            allActive={!activeStatus}
            onSelectAll={() => updateParam("status", "")}
            items={availableStatuses.map((status) => ({
              value: status,
              label: STATUS_LABELS[status],
              active: activeStatus === status,
              onSelect: () =>
                updateParam("status", activeStatus === status ? "" : status),
            }))}
          />
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <section aria-labelledby="projects-results-heading">
          <h2 id="projects-results-heading" className="sr-only">
            Project results
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {filteredProjects.map((meta) => (
              <ProjectCard key={meta.slug} meta={meta} />
            ))}
          </div>
        </section>
      ) : (
        <div className="border-border bg-surface rounded-xl border border-dashed p-10 text-center">
          <p className="text-ink font-medium">No matching projects found.</p>
          <p className="text-ink-muted mt-1 text-sm">
            Try clearing one of the active filters or searching a different
            keyword.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="border-border-strong bg-surface-raised text-ink hover:border-accent hover:text-accent focus-visible:ring-accent mt-4 inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Show All Projects
          </button>
        </div>
      )}
    </div>
  );
}

interface FilterRowProps {
  label: string;
  allActive: boolean;
  onSelectAll: () => void;
  items: Array<{
    value: string;
    label: string;
    active: boolean;
    onSelect: () => void;
  }>;
}

function FilterRow({ label, allActive, onSelectAll, items }: FilterRowProps) {
  return (
    <div
      role="group"
      aria-label={`Filter by ${label}`}
      className="flex flex-wrap items-center gap-2"
    >
      <span className="text-ink-muted w-20 shrink-0 font-mono text-xs">
        {label}
      </span>
      <button
        type="button"
        onClick={onSelectAll}
        aria-pressed={allActive}
        className={`focus-visible:ring-accent rounded-full border px-3 py-1 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none ${
          allActive
            ? "border-accent/50 bg-accent-soft text-accent"
            : "border-border bg-canvas text-ink-muted hover:border-border-strong hover:text-ink"
        }`}
      >
        All
      </button>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={item.onSelect}
          aria-pressed={item.active}
          className={`focus-visible:ring-accent rounded-full border px-3 py-1 font-mono text-xs transition-colors focus-visible:ring-2 focus-visible:outline-none ${
            item.active
              ? "border-accent/50 bg-accent-soft text-accent"
              : "border-border bg-canvas text-ink-muted hover:border-border-strong hover:text-ink"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
