/**
 * List thumb box per size (moto / brand / taxonomy / article share it).
 * Width clamps with viewport so rows stay readable on narrow screens.
 */
export const LIST_PX = {
  /** Dense rows inside dialogs. */
  xs: {
    w: 72,
    h: 54,
    cssW: "4.5rem",
  },
  sm: {
    w: 88,
    h: 66,
    cssW: "clamp(4.5rem, 18vw, 5.5rem)",
  },
  md: {
    w: 112,
    h: 84,
    cssW: "clamp(5.5rem, 20vw, 7rem)",
  },
  lg: {
    w: 144,
    h: 108,
    cssW: "clamp(6.5rem, 22vw, 9rem)",
  },
  /** Article catalog rows. */
  xl: {
    w: 208,
    h: 156,
    cssW: "clamp(7rem, 24vw, 13rem)",
  },
} as const;
