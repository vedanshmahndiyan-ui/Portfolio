"use client";

import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Compass,
  FolderGit2,
  Search,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

export type CommandItemKind = "page" | "project" | "note";

export interface CommandItem {
  id: string;
  kind: CommandItemKind;
  title: string;
  description: string;
  href: string;
  meta?: string;
  keywords?: string[];
}

interface CommandPaletteProps {
  items: CommandItem[];
}

const KIND_LABELS: Record<CommandItemKind, string> = {
  page: "Pages",
  project: "Projects",
  note: "Learning Lab",
};

function KindIcon({ kind }: { kind: CommandItemKind }) {
  if (kind === "project") {
    return (
      <FolderGit2 className="text-accent h-4 w-4 shrink-0" aria-hidden="true" />
    );
  }
  if (kind === "note") {
    return (
      <BookOpen className="text-accent h-4 w-4 shrink-0" aria-hidden="true" />
    );
  }
  return (
    <Compass className="text-ink-muted h-4 w-4 shrink-0" aria-hidden="true" />
  );
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export function CommandPalette({ items }: CommandPaletteProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) => {
      const haystack = [
        item.title,
        item.description,
        item.meta ?? "",
        ...(item.keywords ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [items, query]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) {
            setQuery("");
            setActiveIndex(0);
          }
          return next;
        });
        return;
      }

      if (
        !open &&
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        setQuery("");
        setActiveIndex(0);
        setOpen(true);
        return;
      }

      if (open && event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = window.requestAnimationFrame(() => inputRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  function openPalette() {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
  }

  function closePalette() {
    setOpen(false);
  }

  function selectItem(item: CommandItem) {
    setOpen(false);
    setQuery("");
    router.push(item.href);
  }

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (filtered.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      const chosen = filtered[safeActiveIndex];
      if (chosen) selectItem(chosen);
    }
  }

  const grouped = useMemo(() => {
    const order: CommandItemKind[] = ["project", "note", "page"];
    return order
      .map((kind) => ({
        kind,
        label: KIND_LABELS[kind],
        entries: filtered.filter((item) => item.kind === kind),
      }))
      .filter((group) => group.entries.length > 0);
  }, [filtered]);

  return (
    <>
      <button
        type="button"
        onClick={openPalette}
        aria-label="Open quick search (Command K)"
        className="border-border bg-surface text-ink-muted hover:border-border-strong hover:text-ink focus-visible:ring-accent inline-flex h-9 items-center gap-2 rounded-lg border px-2.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none sm:px-3"
      >
        <Search className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Search</span>
        <kbd className="border-border bg-canvas text-ink-muted hidden rounded border px-1.5 py-0.5 font-mono text-[10px] sm:inline">
          ⌘K
        </kbd>
      </button>

      {open && (
        <div
          className="bg-canvas/70 fixed inset-0 z-50 flex items-start justify-center px-4 pt-20 backdrop-blur-sm sm:pt-28"
          onClick={closePalette}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            onClick={(event) => event.stopPropagation()}
            className="border-border-strong bg-surface animate-palette-in w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl"
          >
            <div className="border-border flex items-center gap-3 border-b px-4 py-3">
              <Search
                className="text-ink-muted h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <label htmlFor="command-palette-input" className="sr-only">
                Search pages, projects, and notes
              </label>
              <input
                ref={inputRef}
                id="command-palette-input"
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Jump to a project, note, or page..."
                className="text-ink placeholder:text-ink-muted flex-1 bg-transparent text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close search"
                className="text-ink-muted hover:bg-surface-raised hover:text-ink focus-visible:ring-accent rounded-md p-1 transition-colors focus-visible:ring-2 focus-visible:outline-none"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto p-2">
              {grouped.length === 0 ? (
                <p className="text-ink-muted py-10 text-center text-sm">
                  No matches for &ldquo;{query.trim()}&rdquo;.
                </p>
              ) : (
                grouped.map((group) => (
                  <div key={group.kind} className="mb-2 last:mb-0">
                    <p className="text-ink-muted px-3 py-1.5 font-mono text-[10px] tracking-wider uppercase">
                      {group.label}
                    </p>
                    <ul role="listbox" aria-label={group.label}>
                      {group.entries.map((item) => {
                        const flatIndex = filtered.indexOf(item);
                        const isActive = flatIndex === safeActiveIndex;
                        return (
                          <li key={item.id}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isActive}
                              onMouseEnter={() => setActiveIndex(flatIndex)}
                              onClick={() => selectItem(item)}
                              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                                isActive
                                  ? "bg-accent-soft text-ink"
                                  : "text-ink-muted hover:bg-surface-raised hover:text-ink"
                              }`}
                            >
                              <div className="flex min-w-0 items-center gap-3">
                                <KindIcon kind={item.kind} />
                                <div className="min-w-0">
                                  <p className="text-ink truncate text-sm font-medium">
                                    {item.title}
                                  </p>
                                  <p className="text-ink-muted truncate text-xs">
                                    {item.meta
                                      ? `${item.meta} · ${item.description}`
                                      : item.description}
                                  </p>
                                </div>
                              </div>
                              <ArrowRight
                                className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                                  isActive
                                    ? "text-accent opacity-100"
                                    : "opacity-0"
                                }`}
                                aria-hidden="true"
                              />
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            <div className="border-border bg-canvas/50 text-ink-muted flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2 font-mono text-[10px]">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span>↵ open</span>
                <span>esc close</span>
              </div>
              <span>shortcut: ⌘K / Ctrl+K / /</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
