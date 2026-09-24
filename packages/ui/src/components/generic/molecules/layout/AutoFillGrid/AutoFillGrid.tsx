import { useSlots } from "../../../../../types/useSlots.js";
import type { AutoFillGridProps } from "./AutoFillGrid.type.js";
import { autoFillGridStyles } from "./AutoFillGrid.styles.js";

export function AutoFillGrid({
  children,
  min = "md",
  gap = "md",
  mt,
  className,
  sx,
  slots,
  slotProps,
}: AutoFillGridProps) {
  const slot = useSlots(autoFillGridStyles, {
    slots,
    slotProps,
    className,
    sx: { gap, gridAutoFill: min, ...(mt ? { mt } : {}), ...sx },
  });

  return (
    <slot.root.Component {...slot.root.props}>{children}</slot.root.Component>
  );
}
