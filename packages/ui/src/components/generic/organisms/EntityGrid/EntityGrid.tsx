import * as React from "react";
import { Box } from "../../atoms/Box/Box.js";
import { cn } from "../../../../utils/cn.js";
import { entityGridVariants } from "./EntityGrid.variants.js";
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
      className={cn(
        entityGridVariants({ columns }),
        classes?.root,
        className,
        slotProps?.root?.className,
      )}
    >
      {children}
    </Root>
  );
}
