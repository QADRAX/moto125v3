"use client";

import type { Components } from "react-markdown";
import TrackableLink from "./TrackableLink";
import TrackedHeading from "./TrackedHeading";

/**
 * Partial react-markdown overrides for GA tracking on article body.
 * Merged onto package {@link articleMarkdownComponents} via ArticleView.
 *
 * The hero holds the article's only h1, so markdown headings render one
 * level down (`#` → h2 …) and keep their look and outline depth.
 */
export const articleTrackingMarkdownComponents: Partial<Components> = {
  a: ({ href, children, node: _node, ...rest }) => (
    <TrackableLink href={href ?? "#"} {...rest}>
      {children}
    </TrackableLink>
  ),
  h1: ({ children, node: _node, ...rest }) => (
    <TrackedHeading as="h2" outlineLevel={1} className="mt-6 scroll-mt-24 text-3xl font-bold" {...rest}>
      {children}
    </TrackedHeading>
  ),
  h2: ({ children, node: _node, ...rest }) => (
    <TrackedHeading as="h3" outlineLevel={2} className="mt-6 scroll-mt-24 text-2xl font-bold" {...rest}>
      {children}
    </TrackedHeading>
  ),
  h3: ({ children, node: _node, ...rest }) => (
    <TrackedHeading as="h4" outlineLevel={3} className="mt-6 scroll-mt-24 text-xl font-bold" {...rest}>
      {children}
    </TrackedHeading>
  ),
  h4: ({ children, node: _node, ...rest }) => (
    <TrackedHeading as="h5" outlineLevel={4} className="mt-4 scroll-mt-24 text-lg font-semibold" {...rest}>
      {children}
    </TrackedHeading>
  ),
};
