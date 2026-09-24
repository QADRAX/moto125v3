import type { CreateSlotsAndSlotProps } from "../../../../../types/slots.js";
import type { ActiveFilterToggleSlotMap } from "./ActiveFilterToggle.styles.js";

/**
 * Props for {@link ActiveFilterToggle}: labeled switch for “active only” style filters.
 */
export type ActiveFilterToggleOwnProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Visible label beside the switch. */
  label?: string;
  className?: string;
};

export type ActiveFilterToggleProps = ActiveFilterToggleOwnProps &
  CreateSlotsAndSlotProps<ActiveFilterToggleSlotMap>;
