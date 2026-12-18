import type { Sx } from "../../../../../utils/sx.js";

/** Prose heading spacing / scale per level. */

export const proseHeadingSx = {
  1: {
    mt: "lg",
    fontSize: "3xl",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  2: {
    mt: "lg",
    fontSize: "2xl",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  3: {
    mt: "lg",
    fontSize: "xl",
    fontWeight: "bold",
    textTransform: "uppercase",
  },
  4: {
    mt: "md",
    fontSize: "lg",
    fontWeight: "semibold",
    textTransform: "uppercase",
  },
} as const satisfies Record<1 | 2 | 3 | 4, Sx>;
