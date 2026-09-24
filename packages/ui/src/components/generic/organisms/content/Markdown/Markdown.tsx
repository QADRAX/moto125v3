"use client";

import * as React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkSmartypants from "remark-smartypants";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { createMarkdownComponents } from "../../../../../utils/createMarkdownComponents.js";
import { defaultMarkdownComponents } from "../../../molecules/content/DefaultMarkdownComponents/defaultMarkdownComponents.js";
import { useSlots } from "../../../../../types/useSlots.js";
import type { MarkdownProps } from "./Markdown.type.js";
import { markdownStyles } from "./Markdown.styles.js";

/**
 * Generic GFM markdown organism — plugins + pluggable tag→component map.
 * Pass `components` to override {@link defaultMarkdownComponents}
 * (see moto125 `articleMarkdownComponents`).
 */
export function Markdown({
  source,
  className,
  sx,
  components,
  slots,
  slotProps,
}: MarkdownProps) {
  const resolved = React.useMemo(
    () => createMarkdownComponents(defaultMarkdownComponents, components),
    [components],
  );

  const slot = useSlots(markdownStyles, {
    slots,
    slotProps,
    className,
    sx,
  });

  if (!source) return null;

  return (
    <slot.root.Component {...slot.root.props}>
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
    </slot.root.Component>
  );
}
