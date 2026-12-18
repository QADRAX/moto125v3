/** Shared timings for responsive chrome crossfades (header / dock labels). */
export const RESPONSIVE_REVEAL_MS = 320;

export const RESPONSIVE_REVEAL_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Opacity-only — same recipe as Breadcrumbs (inline style, always-on transition). */
export const RESPONSIVE_OPACITY_TRANSITION = `opacity ${RESPONSIVE_REVEAL_MS}ms ${RESPONSIVE_REVEAL_EASE}`;

export const RESPONSIVE_INLINE_LABEL_TRANSITION = [
  `opacity ${RESPONSIVE_REVEAL_MS}ms ${RESPONSIVE_REVEAL_EASE}`,
  `max-width ${RESPONSIVE_REVEAL_MS}ms ${RESPONSIVE_REVEAL_EASE}`,
  `margin-inline-start ${RESPONSIVE_REVEAL_MS}ms ${RESPONSIVE_REVEAL_EASE}`,
].join(", ");

/** Absolute overlay layer for header mobile ↔ desktop crossfade. */
export function getRevealLayerStyle(
  visible: boolean,
  allowTransition = true,
): {
  position: "absolute";
  inset: number;
  width: string;
  height: string;
  transition: string;
  opacity: number;
  pointerEvents: "auto" | "none";
} {
  return {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    transition: allowTransition ? RESPONSIVE_OPACITY_TRANSITION : "none",
    opacity: visible ? 1 : 0,
    pointerEvents: visible ? "auto" : "none",
  };
}

/** Collapse + fade for dock action labels (tipo / filtros / ordenar / vista). */
export function getInlineLabelRevealStyle(
  visible: boolean,
  shownOpacity: number,
  allowTransition = true,
): {
  display: "inline-block";
  overflow: "hidden";
  whiteSpace: "nowrap";
  verticalAlign: "bottom";
  transition: string;
  maxWidth: string | number;
  opacity: number;
  marginInlineStart: string | number;
  pointerEvents: "auto" | "none";
} {
  return {
    display: "inline-block",
    overflow: "hidden",
    whiteSpace: "nowrap",
    verticalAlign: "bottom",
    transition: allowTransition ? RESPONSIVE_INLINE_LABEL_TRANSITION : "none",
    maxWidth: visible ? "12rem" : 0,
    opacity: visible ? shownOpacity : 0,
    marginInlineStart: visible ? 0 : "-0.375rem",
    pointerEvents: visible ? "auto" : "none",
  };
}
