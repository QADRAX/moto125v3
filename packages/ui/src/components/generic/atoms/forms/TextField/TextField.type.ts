import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";
import type { TextFieldVariantProps } from "./TextField.variants.js";

/** Props for a single-line text input with optional trailing adornment. */
export type TextFieldProps = TextFieldVariantProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "color"> & {
    className?: string;
    classes?: { root?: string; input?: string; adornment?: string };
    sx?: Sx;
    /** Content rendered inside the field (e.g. trailing icon). */
    endAdornment?: React.ReactNode;
  };
