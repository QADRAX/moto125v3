import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";
import type { TextFieldVariantProps } from "./TextField.variants.js";

/** Props for a single-line text input with optional trailing adornment. */
export type TextFieldOwnProps = {
  /** Extra right padding when `endAdornment` is present. */
  adornment?: TextFieldVariantProps["adornment"];
  /** Additional CSS class names on the wrapper. */
  className?: string;
  /** Slot class names for wrapper, input, and adornment. */
  classes?: { root?: string; input?: string; adornment?: string };
  /** Theme-aware layout overrides. */
  sx?: Sx;
  /** Content rendered inside the field (e.g. trailing icon). */
  endAdornment?: React.ReactNode;
};

export type TextFieldProps = TextFieldOwnProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "color">;
