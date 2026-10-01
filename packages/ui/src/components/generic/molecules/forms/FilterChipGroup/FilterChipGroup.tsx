import { useSlots } from "../../../../../types/useSlots.js";
import type { FilterChipGroupProps } from "./FilterChipGroup.type.js";
import { filterChipGroupStyles } from "./FilterChipGroup.styles.js";

/** Labeled wrap row of filter chips. */
export function FilterChipGroup({
  label,
  children,
  slots,
  slotProps,
}: FilterChipGroupProps) {
  const slot = useSlots(filterChipGroupStyles, {
    slots,
    slotProps,
    extras: {
      label: label ? { children: label } : { children: null },
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>
      {label ? <slot.label.Component {...slot.label.props} /> : null}
      <slot.group.Component {...slot.group.props}>{children}</slot.group.Component>
    </slot.root.Component>
  );
}
