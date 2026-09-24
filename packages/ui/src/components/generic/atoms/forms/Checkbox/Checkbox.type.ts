import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";
import type { CheckboxVariantProps } from "./Checkbox.variants.js";

/**
 * Props for a native checkbox input styled as a design-system control.
 * Prefer {@link Switch} for settings toggles; use Checkbox for multi-select lists.
 */
export type CheckboxOwnProps = CheckboxVariantProps & {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  /** Accessible name when no visible label is associated. */
  "aria-label"?: string;
  className?: string;
  classes?: { root?: string };
  sx?: Sx;
};

export type CheckboxProps = CheckboxOwnProps &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "size" | "type"
  >;
