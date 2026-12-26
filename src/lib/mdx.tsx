import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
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

const mdxComponents = {
  MermaidDiagram,
  a: MdxLink,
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
