"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import { paginationDockStyles } from "./PaginationDock.styles.js";
import type { PaginationDockProps } from "./PaginationDock.type.js";

/**
 * Sticky bottom pagination dock (shell width). Sticks to the viewport bottom
 * while its page frame is on screen; scrolls away naturally with the footer —
 * no fixed↔relative swap (avoids flicker / margin jumps).
 * Soft fade matches StickyDock (shared dock chrome constants).
 */
export function PaginationDock({
  children,
  enabled = true,
  slots,
  slotProps,
}: PaginationDockProps) {
  const active = enabled && children != null;
  const slot = useSlots(paginationDockStyles, { slots, slotProps });

  if (!active) return null;

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.fade.Component {...slot.fade.props} />
      <slot.surface.Component {...slot.surface.props}>
        <slot.container.Component {...slot.container.props}>
          <slot.row.Component {...slot.row.props}>{children}</slot.row.Component>
        </slot.container.Component>
      </slot.surface.Component>
    </slot.root.Component>
  );
}
