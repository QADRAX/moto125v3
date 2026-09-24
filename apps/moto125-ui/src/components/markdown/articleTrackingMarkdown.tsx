"use client";

import type { Components } from "react-markdown";
import TrackableLink from "./TrackableLink";
import TrackedHeading from "./TrackedHeading";

/**
 * Partial react-markdown overrides for GA tracking on article body.
 * Merged onto package {@link articleMarkdownComponents} via ArticleView.
 */
export const articleTrackingMarkdownComponents: Partial<Components> = {
  a: ({ href, children, ...rest }) => (
    <TrackableLink href={href ?? "#"} {...rest}>
      {children}
    </TrackableLink>
  ),
  h1: ({ children, ...rest }) => (
    <TrackedHeading as="h1" className="mt-6 scroll-mt-24 text-3xl font-bold" {...rest}>
      {children}
    </TrackedHeading>
  ),
  h2: ({ children, ...rest }) => (
    <TrackedHeading as="h2" className="mt-6 scroll-mt-24 text-2xl font-bold" {...rest}>
      {children}
    </TrackedHeading>
  ),
  h3: ({ children, ...rest }) => (
    <TrackedHeading as="h3" className="mt-6 scroll-mt-24 text-xl font-bold" {...rest}>
      {children}
    </TrackedHeading>
  ),
  h4: ({ children, ...rest }) => (
    <TrackedHeading as="h4" className="mt-4 scroll-mt-24 text-lg font-semibold" {...rest}>
      {children}
    </TrackedHeading>
  ),
};
