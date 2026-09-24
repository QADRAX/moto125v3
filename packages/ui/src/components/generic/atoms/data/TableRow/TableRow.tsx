import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { tableRowVariants } from "./TableRow.variants.js";
import type { TableRowProps } from "./TableRow.type.js";

export const TableRow = React.forwardRef(function TableRow(
  props: TableRowProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "tr",
    className,
    sx,
    variant,
    children,
    ...rest
  } = props;
  return (
    <Component
      ref={ref as never}
      className={cn(
        tableRowVariants({ variant }),
        sxToClassName(sx),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "tr">(
  props: TableRowProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
