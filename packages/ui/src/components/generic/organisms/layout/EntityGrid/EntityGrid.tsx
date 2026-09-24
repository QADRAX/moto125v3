import * as React from "react";
import { Box } from "../../../atoms/layout/Box/Box.js";
import { cn } from "../../../../../utils/cn.js";
import type { EntityGridProps } from "./EntityGrid.type.js";

export function EntityGrid({
  children,
  columns = 3,
  className,
  classes,
  slots,
  slotProps,
}: EntityGridProps) {
  const Root = slots?.root ?? Box;

  return (
    <Root
      {...slotProps?.root}
      sx={{ display: "grid", gap: "md", gridCols: columns, ...slotProps?.root?.sx }}
      className={cn(classes?.root, className, slotProps?.root?.className)}
    >
      {children}
    </Root>
  );
}
