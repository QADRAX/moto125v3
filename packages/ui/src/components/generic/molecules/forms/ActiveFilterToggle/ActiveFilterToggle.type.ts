/**
 * Props for {@link ActiveFilterToggle}: labeled switch for “active only” style filters.
 */
export type ActiveFilterToggleOwnProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Visible label beside the switch. */
  label?: string;
  className?: string;
  classes?: { root?: string; track?: string; thumb?: string; label?: string };
};

export type ActiveFilterToggleProps = ActiveFilterToggleOwnProps;
