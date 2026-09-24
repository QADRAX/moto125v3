import type { Sx } from "../utils/sx.js";

/** Shared control surface for Button, Anchor, Badge, form controls. */
export type ControlOwnProps = {
  className?: string;
  sx?: Sx;
  /** Visual size scale when the atom supports it. */
  size?: "sm" | "md" | "lg";
};
