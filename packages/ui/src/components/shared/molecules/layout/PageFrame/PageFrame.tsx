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

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.scope.Component {...slot.scope.props}>
        {chrome}
        <slot.content.Component {...slot.content.props}>
          {title != null ? (
            <slot.title.Component {...slot.title.props} />
          ) : null}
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
