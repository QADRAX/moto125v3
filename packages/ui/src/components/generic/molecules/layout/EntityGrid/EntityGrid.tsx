import { useSlots } from "../../../../../types/useSlots.js";
import type { EntityGridProps } from "./EntityGrid.type.js";
import { entityGridStyles } from "./EntityGrid.styles.js";

export function EntityGrid({
  children,
  columns = 1,
  columnsSm,
  columnsMd,
  columnsLg,
  gap = "md",
  itemsStretch,
  className,
  sx,
  slots,
  slotProps,
}: EntityGridProps) {
  const slot = useSlots(entityGridStyles, {
    slots,
    slotProps,
    className,
    sx: {
      gap,
      ...(itemsStretch ? { itemsStretch: true } : {}),
      gridCols: columns,
      ...(columnsSm ? { gridColsSm: columnsSm } : {}),
      ...(columnsMd ? { gridColsMd: columnsMd } : {}),
      ...(columnsLg ? { gridColsLg: columnsLg } : {}),
      ...sx,
    },
  });

  return (
    <slot.root.Component {...slot.root.props}>{children}</slot.root.Component>
  );
}
