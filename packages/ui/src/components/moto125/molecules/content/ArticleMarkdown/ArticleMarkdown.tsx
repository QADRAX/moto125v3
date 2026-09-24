"use client";

import * as React from "react";
import { Markdown } from "../../../../generic/organisms/content/Markdown/Markdown.js";
import { articleMarkdownComponents } from "../../../../../moto125/markdown/articleMarkdownComponents.js";
import { isolateMarkdownBlockImages } from "../../../../../utils/isolateMarkdownBlockImages.js";
import type { ArticleMarkdownProps } from "./ArticleMarkdown.type.js";

/**
 * Article-body markdown for moto125 — isolates block images (legacy CMS lines)
 * and uses {@link articleMarkdownComponents} (centered zoomable images).
 */
export function ArticleMarkdown({ source }: ArticleMarkdownProps) {
  const prepared = React.useMemo(
    () => isolateMarkdownBlockImages(source ?? ""),
    [source],
  );

  return (
    <Markdown
      source={prepared}
      components={articleMarkdownComponents}
      className="prose max-w-none"
    />
  );
}
