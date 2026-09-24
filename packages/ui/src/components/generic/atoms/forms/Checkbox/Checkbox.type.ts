import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";
import type { CheckboxVariantProps } from "./Checkbox.variants.js";

/**
 * Props for a native checkbox input styled as a design-system control.
 * Prefer {@link Switch} for settings toggles; use Checkbox for multi-select lists.
 */
export type CheckboxOwnProps = {
  /** Control dimensions. */
  size?: CheckboxVariantProps["size"];
  /** Controlled checked state. */
  checked?: boolean;
  /** Initial checked state for uncontrolled usage. */
  defaultChecked?: boolean;
  /** Called with the next checked value when the user toggles. */
  onChange?: (checked: boolean) => void;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Accessible name when no visible label is associated. */
  "aria-label"?: string;
  /** Additional CSS class names on the input. */
  className?: string;
  /** Slot class names keyed by part. */
  classes?: { root?: string };
  /** Theme-aware layout overrides. */
  sx?: Sx;
};

export type CheckboxProps = CheckboxOwnProps &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "size" | "type"
  >;
