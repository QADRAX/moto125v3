import type * as React from "react";
import type { ControlOwnProps } from "../../../../../types/control.js";

/**
 * Props for a binary on/off switch (`role="switch"`).
 * Prefer this over a raw checkbox when the control toggles a setting.
 */
export type SwitchOwnProps = Omit<ControlOwnProps, "size"> & {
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
  /** Class names for inner parts (e.g. thumb). */
  slotProps?: {
    thumb?: { className?: string };
  };
};

export type SwitchProps = SwitchOwnProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onChange" | "type" | "role" | "aria-checked" | "children"
  >;
