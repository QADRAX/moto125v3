"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import { pageFrameStyles } from "./PageFrame.styles.js";
import type { PageFrameProps } from "./PageFrame.type.js";

/**
 * Page frame molecule: optional sticky chrome + content + pagination dock.
 * Pagination sits outside the main content column so shell width stays stable.
 */
export function PageFrame({
  chrome,
  banner,
  children,
  pagination,
  title,
  titleAppearance = "brand",
  flush = false,
  slots,
  slotProps,
}: PageFrameProps) {
  const slot = useSlots(pageFrameStyles, {
    slots,
    slotProps,
    extras: {
      content: flush ? { variant: "flush" as const } : {},
      title: {
        appearance: titleAppearance,
        children: title,
      },
    },
  });

  const heading =
    title != null ? <slot.title.Component {...slot.title.props} /> : null;

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.scope.Component {...slot.scope.props}>
        {chrome}
        {/* The page title goes before any other heading. */}
        {banner != null ? heading : null}
        {banner}
        <slot.content.Component {...slot.content.props}>
          {banner != null ? null : heading}
          {children != null ? (
            <slot.body.Component {...slot.body.props}>
              {children}
            </slot.body.Component>
          ) : null}
        </slot.content.Component>
        {pagination}
      </slot.scope.Component>
    </slot.root.Component>
  );
}
