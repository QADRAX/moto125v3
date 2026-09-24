import type * as React from "react";
import type { ControlOwnProps } from "../../../../../types/control.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { TextFieldVariantProps } from "./TextField.variants.js";

/** Props for a single-line text input with optional trailing adornment. */
export type TextFieldOwnProps = Omit<ControlOwnProps, "size"> & {
  mb?: SpaceScale;
  maxWidth?: LayoutSx["maxWidth"];
  width?: LayoutSx["width"];
  /** Extra right padding when `endAdornment` is present. */
  adornment?: TextFieldVariantProps["adornment"];
  /** Content rendered inside the field (e.g. trailing icon). */
  endAdornment?: React.ReactNode;
  /** Class names for inner parts. */
  slotProps?: {
    input?: { className?: string };
    adornment?: { className?: string };
  };
};

export type TextFieldProps = TextFieldOwnProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "color">;
