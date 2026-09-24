import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { TableBodyProps } from "./TableBody.type.js";

export const TableBody = React.forwardRef(function TableBody(
  props: TableBodyProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "tbody",
    className,
    sx,
    children,
    ...rest
  } = props;
  return (
    <Component
      ref={ref as never}
      className={cn(sxToClassName(sx), className)}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "tbody">(
  props: TableBodyProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
