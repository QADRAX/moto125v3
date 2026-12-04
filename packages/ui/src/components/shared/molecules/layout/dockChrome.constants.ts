/**
 * Shared sticky-dock chrome (top StickyDock, article overlay, PaginationDock).
 * Keep fade + transition identical so soft edges match across placements.
 */

export const DOCK_MOTION_MS = 280;

export const DOCK_MOTION_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export const DOCK_OVERLAY_TRANSITION =
  `transform ${DOCK_MOTION_MS}ms ${DOCK_MOTION_EASE}` as const;

/** Enter/exit on the sticky root itself (never on an ancestor — that breaks sticky). */
export const DOCK_PRESENCE_TRANSITION =
  `opacity ${DOCK_MOTION_MS}ms ${DOCK_MOTION_EASE}` as const;

/**
 * Soft edge into scrolling content.
 * Avoid CSS `transparent` (rgba(0,0,0,0)) — white→transparent interpolates
 * through gray and reads as a hard box edge.
 */
export const DOCK_FADE_DOWN =
  "linear-gradient(to bottom, var(--color-surface), color-mix(in srgb, var(--color-surface) 0%, transparent))" as const;

export const DOCK_FADE_UP =
  "linear-gradient(to top, var(--color-surface), color-mix(in srgb, var(--color-surface) 0%, transparent))" as const;
