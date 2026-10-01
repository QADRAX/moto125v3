/**
 * Shared sticky-dock chrome (top StickyDock, article overlay, PaginationDock).
 * Keep fade + transition identical so soft edges match across placements.
 */

export const DOCK_OVERLAY_TRANSITION =
  "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)" as const;

/**
 * Soft edge into scrolling content.
 * Avoid CSS `transparent` (rgba(0,0,0,0)) — white→transparent interpolates
 * through gray and reads as a hard box edge.
 */
export const DOCK_FADE_DOWN =
  "linear-gradient(to bottom, var(--color-surface), color-mix(in srgb, var(--color-surface) 0%, transparent))" as const;

export const DOCK_FADE_UP =
  "linear-gradient(to top, var(--color-surface), color-mix(in srgb, var(--color-surface) 0%, transparent))" as const;
