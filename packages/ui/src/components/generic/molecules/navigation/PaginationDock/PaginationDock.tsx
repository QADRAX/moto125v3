"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import { paginationDockStyles } from "./PaginationDock.styles.js";
import type { PaginationDockProps } from "./PaginationDock.type.js";

/**
 * Sticky bottom pagination dock (shell width). Sticks to the viewport bottom
 * while its page frame is on screen; scrolls away naturally with the footer —
 * no fixed↔relative swap (avoids flicker / margin jumps).
 * Soft fade matches StickyDock (shared dock chrome constants).
 *
 * Optional `summary` sits left; pagination `children` sit right.
 */
export function PaginationDock({
  children,
  summary,
  enabled = true,
  slots,
  slotProps,
}: PaginationDockProps) {
  const hasSummary = summary != null && summary !== false && summary !== "";
  const hasNav = children != null;
  const active = enabled && (hasSummary || hasNav);
  const slot = useSlots(paginationDockStyles, {
    slots,
    slotProps,
    extras: {
      row: {
        justify: hasSummary ? ("between" as const) : ("end" as const),
      },
    },
  });

  if (!active) return null;

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.fade.Component {...slot.fade.props} />
      <slot.surface.Component {...slot.surface.props}>
        <slot.container.Component {...slot.container.props}>
          <slot.row.Component {...slot.row.props}>
            {hasSummary ? (
              <slot.summary.Component {...slot.summary.props}>
                {summary}
              </slot.summary.Component>
            ) : null}
            {hasNav ? (
              <slot.nav.Component {...slot.nav.props}>{children}</slot.nav.Component>
            ) : null}
          </slot.row.Component>
        </slot.container.Component>
      </slot.surface.Component>
    </slot.root.Component>
  );
}
