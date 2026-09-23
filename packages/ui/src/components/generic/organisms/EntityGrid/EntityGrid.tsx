import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { cn } from "../../../../utils/cn.js";
import type { EntityGridProps } from "./EntityGrid.type.js";

const colsClass = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
} as const;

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
      className={cn(
        "grid gap-4",
        colsClass[columns],
        classes?.root,
        className,
        slotProps?.root?.className,
      )}
    >
      {children}
    </Root>
  );
}
