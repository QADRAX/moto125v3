import type * as React from "react";
import type { ControlOwnProps } from "../../../../../types/control.js";
import type { CheckboxVariantProps } from "./Checkbox.variants.js";

/**
 * Props for a native checkbox input styled as a design-system control.
 * Prefer {@link Switch} for settings toggles; use Checkbox for multi-select lists.
 */
export type CheckboxOwnProps = Omit<ControlOwnProps, "size"> & {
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
};

export type CheckboxProps = CheckboxOwnProps &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "onChange" | "size" | "type"
  >;
