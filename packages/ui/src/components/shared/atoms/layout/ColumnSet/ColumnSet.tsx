import type * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { columnSetVariants } from "./ColumnSet.variants.js";
import type { ColumnSetProps } from "./ColumnSet.type.js";

/**
 * Side-by-side columns that keep every item visible on a phone.
 * For ordinary card grids use `Grid`.
 */
export function ColumnSet<C extends React.ElementType = "div">({
  component,
  columns,
  variant,
  sticky,
  striped,
  style,
  children,
  ...rest
}: ColumnSetProps<C>) {
  const Component: React.ElementType = component ?? "div";
  return (
    <Component
      className={cn(columnSetVariants({ variant, sticky, striped }))}
      style={{
        ["--columns" as string]: columns,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}
