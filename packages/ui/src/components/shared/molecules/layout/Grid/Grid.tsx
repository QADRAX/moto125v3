import { useSlots } from "../../../../../types/useSlots.js";
import type { GridProps } from "./Grid.type.js";
import { gridStyles } from "./Grid.styles.js";

/**
 * CSS grid layout molecule.
 * - Auto-fill: pass `min` (sm | md | lg).
 * - Fixed columns: pass `columns` / responsive breakpoints.
 */
export function Grid({
  children,
  columns = 1,
  columnsSm,
  columnsMd,
  columnsLg,
  min,
  gap = "md",
  mt,
  itemsStretch,
  equalRows,
  sx,
  slots,
  slotProps,
}: GridProps) {
  const slot = useSlots(gridStyles, {
    slots,
    slotProps,
    sx: min
      ? {
          gap,
          gridAutoFill: min,
          ...(mt ? { mt } : {}),
          ...sx,
        }
      : {
          gap,
          ...(itemsStretch ? { itemsStretch: true } : {}),
          ...(equalRows ? { equalRows: true } : {}),
          gridCols: columns,
          ...(columnsSm ? { gridColsSm: columnsSm } : {}),
          ...(columnsMd ? { gridColsMd: columnsMd } : {}),
          ...(columnsLg ? { gridColsLg: columnsLg } : {}),
          ...(mt ? { mt } : {}),
          ...sx,
        },
  });

  return (
    <slot.root.Component {...slot.root.props}>{children}</slot.root.Component>
  );
}
