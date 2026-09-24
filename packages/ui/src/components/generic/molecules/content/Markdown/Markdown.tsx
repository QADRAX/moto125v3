"use client";

import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkSmartypants from "remark-smartypants";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { createMarkdownComponents } from "./createMarkdownComponents.js";
import { defaultMarkdownComponents } from "./defaultMarkdownComponents.js";
import type { MarkdownProps } from "./Markdown.type.js";

/**
 * Generic markdown renderer with GFM plugins.
 * Pass `components` to override tag mappings (see moto125 `articleMarkdownComponents`).
 */
export function Markdown({ source, className, components }: MarkdownProps) {
  if (!source) return null;

  const resolved = React.useMemo(
    () => createMarkdownComponents(defaultMarkdownComponents, components),
    [components],
  );

  return (
    <Box component="section" sx={{ maxWidth: "prose" }} className={className}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkSmartypants]}
        rehypePlugins={[
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: "wrap" }],
        ]}
        components={resolved}
      >
        {source}
      </ReactMarkdown>
    </Box>
  );
}
