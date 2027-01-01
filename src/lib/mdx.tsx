import Image from "next/image";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { CodeBlock } from "@/components/CodeBlock";
import { MermaidDiagram } from "@/components/MermaidDiagram";

interface MdastNode {
  type: string;
  lang?: string | null;
  value?: string;
  name?: string;
  attributes?: Array<{
    type: "mdxJsxAttribute";
    name: string;
    value: string;
  }>;
  children?: MdastNode[];
}

function remarkMermaid() {
  return (tree: MdastNode) => {
    const transform = (node: MdastNode) => {
      if (!node.children) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (!child) continue;
        if (child.type === "code" && child.lang === "mermaid") {
          node.children[i] = {
            type: "mdxJsxFlowElement",
            name: "MermaidDiagram",
            attributes: [
              {
                type: "mdxJsxAttribute",
                name: "chart",
                value: child.value ?? "",
              },
            ],
            children: [],
          };
        } else {
          transform(child);
        }
      }
    };
    transform(tree);
  };
}

function MdxLink({
  href = "",
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }
  const isSafeExternal =
    href.startsWith("https://") || href.startsWith("http://");
  if (!isSafeExternal) {
    return <span>{children}</span>;
  }
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" {...props}>
      {children}
    </a>
  );
}

function MdxImage({
  src,
  alt = "",
  width,
  height,
}: ComponentPropsWithoutRef<"img">) {
  if (typeof src !== "string" || !src) {
    return null;
  }

  const isLocalAsset = src.startsWith("/images/") && !src.includes("..");
  if (isLocalAsset) {
    const parsedWidth =
      typeof width === "number" ? width : Number.parseInt(String(width), 10);
    const parsedHeight =
      typeof height === "number" ? height : Number.parseInt(String(height), 10);
    const hasDimensions =
      Number.isFinite(parsedWidth) &&
      parsedWidth > 0 &&
      Number.isFinite(parsedHeight) &&
      parsedHeight > 0;

    return (
      <span className="border-border bg-surface my-6 block overflow-hidden rounded-xl border">
        <Image
          src={src}
          alt={alt}
          width={hasDimensions ? parsedWidth : 1200}
          height={hasDimensions ? parsedHeight : 675}
          sizes="(max-width: 768px) 100vw, 768px"
          unoptimized={src.toLowerCase().endsWith(".gif")}
          className="h-auto w-full object-cover"
        />
      </span>
    );
  }

  const isSafeExternal =
    src.startsWith("https://") || src.startsWith("http://");
  if (!isSafeExternal) {
    return null;
  }

  return (
    <span className="border-border bg-surface my-6 block overflow-hidden rounded-xl border">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="h-auto w-full object-cover"
      />
    </span>
  );
}

const mdxComponents = {
  MermaidDiagram,
  a: MdxLink,
  img: MdxImage,
  pre: CodeBlock,
};

export async function renderMdxContent(source: string) {
  const { content } = await compileMDX({
    source,
    components: mdxComponents,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm, remarkMermaid],
        rehypePlugins: [
          [
            rehypePrettyCode,
            {
              theme: {
                dark: "github-dark-dimmed",
                light: "github-light",
              },
              keepBackground: false,
            },
          ],
        ],
      },
    },
  });

  return content;
}
