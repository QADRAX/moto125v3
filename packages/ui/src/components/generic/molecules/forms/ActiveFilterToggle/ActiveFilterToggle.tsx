"use client";

import { useSlots } from "../../../../../types/useSlots.js";
import type { ActiveFilterToggleProps } from "./ActiveFilterToggle.type.js";
import { activeFilterToggleStyles } from "./ActiveFilterToggle.styles.js";

/**
 * Labeled filter switch — composes {@link Switch} + caption text.
 */
export function ActiveFilterToggle({
  checked,
  onChange,
  label = "Filter",
  slots,
  slotProps,
}: ActiveFilterToggleProps) {
  const slot = useSlots(activeFilterToggleStyles, {
    slots,
    slotProps,
    extras: {
      label: { children: label },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      <slot.switch.Component
        {...slot.switch.props}
        checked={checked}
        onChange={onChange}
      />
      <slot.label.Component {...slot.label.props} />
    </slot.root.Component>
  );
}
