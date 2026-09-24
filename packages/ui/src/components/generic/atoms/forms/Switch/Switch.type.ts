import type * as React from "react";
import type { Sx } from "../../../../../utils/sx.js";

/**
 * Props for a binary on/off switch (`role="switch"`).
 * Prefer this over a raw checkbox when the control toggles a setting.
 */
export type SwitchOwnProps = {
  /** Whether the switch is on. */
  checked: boolean;
  /** Called with the next checked value when the user activates the control. */
  onChange: (checked: boolean) => void;
  /** Track dimensions; thumb size is derived in the component. */
  size?: "small" | "medium";
  /** Accessible name when no visible label is associated. */
  "aria-label"?: string;
  /** Prevents interaction and dims the control. */
  disabled?: boolean;
  /** Additional CSS class names on the track button. */
  className?: string;
  /** Slot class names for track and thumb. */
  classes?: { root?: string; thumb?: string };
  /** Theme-aware layout overrides on the track. */
  sx?: Sx;
};

export type SwitchProps = SwitchOwnProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onChange" | "type" | "role" | "aria-checked" | "children"
  >;
