"use client";

import { Check, Copy } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

export function CodeBlock({
  children,
  className = "",
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const preRef = useRef<HTMLPreElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    const code = preRef.current?.textContent ?? "";
    if (!code) return;

    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="group/code relative">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Code copied" : "Copy code snippet"}
        className="border-border bg-surface-raised/90 text-ink-muted hover:border-border-strong hover:text-ink focus-visible:ring-accent absolute top-2.5 right-2.5 z-10 inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[11px] opacity-100 backdrop-blur-sm transition-all focus-visible:opacity-100 focus-visible:ring-2 focus-visible:outline-none sm:opacity-0 sm:group-hover/code:opacity-100 print:hidden"
      >
        {copied ? (
          <>
            <Check className="text-accent h-3 w-3" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3 w-3" aria-hidden="true" />
            Copy
          </>
        )}
      </button>
      <pre ref={preRef} className={`${className} pr-20`} {...props}>
        {children}
      </pre>
    </div>
  );
}
