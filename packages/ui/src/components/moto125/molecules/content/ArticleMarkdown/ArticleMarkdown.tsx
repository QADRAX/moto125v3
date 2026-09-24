"use client";

import * as React from "react";
import { Markdown } from "../../../../generic/organisms/content/Markdown/Markdown.js";
import { articleMarkdownComponents } from "../../../../../moto125/markdown/articleMarkdownComponents.js";
import { createMarkdownComponents } from "../../../../../utils/createMarkdownComponents.js";
import { isolateMarkdownBlockImages } from "../../../../../utils/isolateMarkdownBlockImages.js";
import type { ArticleMarkdownProps } from "./ArticleMarkdown.type.js";

/**
 * Article-body markdown for moto125 — isolates block images (legacy CMS lines)
 * and uses {@link articleMarkdownComponents} (centered zoomable images).
 * Host apps may pass `components` to merge GA / tracking overrides.
 */
export function ArticleMarkdown({ source, components }: ArticleMarkdownProps) {
  const prepared = React.useMemo(
    () => isolateMarkdownBlockImages(source ?? ""),
    [source],
  );

  const resolved = React.useMemo(
    () => createMarkdownComponents(articleMarkdownComponents, components),
    [components],
  );

  return (
    <Markdown
      source={prepared}
      components={resolved}
      className="prose max-w-none"
    />
  );
}
