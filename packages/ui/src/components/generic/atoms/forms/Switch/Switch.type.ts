import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";
import type { SwitchVariantProps } from "./Switch.variants.js";

/**
 * Props for a binary on/off switch (`role="switch"`).
 * Prefer this over a raw checkbox when the control toggles a setting.
 */
export type SwitchOwnProps = Omit<SwitchVariantProps, "checked"> & {
  /** Whether the switch is on. */
  checked: boolean;
  /** Called with the next checked value when the user activates the control. */
  onChange: (checked: boolean) => void;
  /** Accessible name when no visible label is associated. */
  "aria-label"?: string;
  disabled?: boolean;
  className?: string;
  classes?: { root?: string; thumb?: string };
  sx?: Sx;
};

export type SwitchProps = SwitchOwnProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onChange" | "type" | "role" | "aria-checked" | "children"
  >;
