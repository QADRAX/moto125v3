"use client";

import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkSmartypants from "remark-smartypants";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { Box } from "../../atoms/Box/Box.js";
import { cn } from "../../../../utils/cn.js";
import { mdComponents } from "./md-components.js";
import type { MarkdownProps } from "./Markdown.type.js";

/**
 * Magazine markdown renderer — same plugins + prose as moto125-ui.
 */
export function Markdown({ source, className }: MarkdownProps) {
  if (!source) return null;

  return (
    <Box component="section" className={cn("prose max-w-none", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkSmartypants]}
        rehypePlugins={[
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
        ]}
        components={mdComponents}
      >
        {source}
      </ReactMarkdown>
    </Box>
  );
}
