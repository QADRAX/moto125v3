"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import { DOCK_PRESENCE_TRANSITION } from "../../layout/dockChrome.constants.js";
import { paginationDockStyles } from "./PaginationDock.styles.js";
import type { PaginationDockProps } from "./PaginationDock.type.js";

/**
 * Sticky bottom pagination dock (shell width). Sticks to the viewport bottom
 * while its page frame is on screen; scrolls away naturally with the footer —
 * no fixed↔relative swap (avoids flicker / margin jumps).
 * Soft fade matches StickyDock (shared dock chrome constants).
 *
 * Optional `summary` sits left (string or rich nodes); pagination `children`
 * sit right.
 */
export function PaginationDock({
  children,
  summary,
  enabled = true,
  visible = true,
  contentVisible = true,
  slots,
  slotProps,
}: PaginationDockProps) {
  const hasSummary = summary != null && summary !== false && summary !== "";
  const hasNav = children != null;
  const active = enabled && (hasSummary || hasNav);
  const shown = visible;
  const contentShown = contentVisible;
  const slot = useSlots(paginationDockStyles, {
    slots,
    slotProps,
    extras: {
      root: {
        "data-pagination-dock-visible": shown ? "true" : "false",
        "aria-hidden": shown ? undefined : true,
        pointerEvents: shown ? undefined : ("none" as const),
        style: {
          bottom: 0,
          opacity: shown ? 1 : 0,
          transition: DOCK_PRESENCE_TRANSITION,
        },
      },
      row: {
        justify: hasSummary ? ("between" as const) : ("end" as const),
        "data-pagination-dock-content-visible": contentShown
          ? "true"
          : "false",
        style: {
          opacity: contentShown ? 1 : 0,
          transition: DOCK_PRESENCE_TRANSITION,
        },
      },
    },
  });

  if (!active) return null;

  const summaryIsPlain =
    typeof summary === "string" || typeof summary === "number";

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.fade.Component {...slot.fade.props} />
      <slot.surface.Component {...slot.surface.props}>
        <slot.container.Component {...slot.container.props}>
          <slot.row.Component {...slot.row.props}>
            {hasSummary ? (
              <slot.summary.Component {...slot.summary.props}>
                {summaryIsPlain ? (
                  <slot.summaryLabel.Component {...slot.summaryLabel.props}>
                    {summary}
                  </slot.summaryLabel.Component>
                ) : (
                  summary
                )}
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
