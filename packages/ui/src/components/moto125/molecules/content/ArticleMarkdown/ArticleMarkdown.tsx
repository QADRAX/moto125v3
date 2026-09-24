"use client";

import * as React from "react";
import { Markdown } from "../../../../generic/organisms/content/Markdown/Markdown.js";
import { articleMarkdownComponents } from "../../../../../moto125/markdown/articleMarkdownComponents.js";
import type { ArticleMarkdownProps } from "./ArticleMarkdown.type.js";

/**
 * Article-body markdown for moto125 — uses {@link articleMarkdownComponents}
 * (zoomable images over the generic default).
 */
export function ArticleMarkdown({ source, className }: ArticleMarkdownProps) {
  return (
    <Markdown
      source={source}
      className={className}
      components={articleMarkdownComponents}
    />
  );
}
