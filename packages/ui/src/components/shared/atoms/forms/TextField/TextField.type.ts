import type * as React from "react";
import type { ControlOwnProps } from "../../../../../types/control.js";
import type { SpaceScale } from "../../../../../sx/types/space.js";
import type { LayoutSx } from "../../../../../sx/types/layout.js";
import type { ColorSx } from "../../../../../sx/types/color.js";
import type { TypographySx } from "../../../../../sx/types/typography.js";
import type { TextFieldVariantProps } from "./TextField.variants.js";

/** Props for a single-line text input with optional trailing adornment. */
export type TextFieldOwnProps = Omit<ControlOwnProps, "size"> & {
  mb?: SpaceScale;
  maxWidth?: LayoutSx["maxWidth"];
  width?: LayoutSx["width"];
  flex?: LayoutSx["flex"];
  minWidth?: LayoutSx["minWidth"];
  border?: ColorSx["border"];
  bg?: ColorSx["bg"];
  fontSize?: TypographySx["fontSize"];
  /** Extra right padding when `endAdornment` is present. */
  adornment?: TextFieldVariantProps["adornment"];
  /** Comfortable (default), large (search boxes), compact / menu (facet search). */
  density?: TextFieldVariantProps["density"];
  /** Decorative content before the text (e.g. search icon). */
  startAdornment?: React.ReactNode;
  /** Content after the text. Buttons inside stay clickable; icons do not. */
  endAdornment?: React.ReactNode;
  /** Reserved for future inner-part overrides. */
  slotProps?: Record<string, never>;
};

export type TextFieldProps = TextFieldOwnProps &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "color">;
