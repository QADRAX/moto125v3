import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { tableCellVariants } from "./TableCell.variants.js";
import type { TableCellProps } from "./TableCell.type.js";

export const TableCell = React.forwardRef(function TableCell(
  props: TableCellProps,
  ref: React.Ref<Element>,
) {
  const {
    component,
    className,
    sx,
    variant = "body",
    verticalAlign,
    align,
    scope,
    children,
    ...rest
  } = props;
  const Component = component ?? (variant === "header" ? "th" : "td");

  return (
    <Component
      ref={ref as never}
      scope={variant === "header" ? (scope ?? "row") : scope}
      className={cn(
        tableCellVariants({ variant, align }),
        sxToClassName({ verticalAlign, ...sx }),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "td">(
  props: TableCellProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
