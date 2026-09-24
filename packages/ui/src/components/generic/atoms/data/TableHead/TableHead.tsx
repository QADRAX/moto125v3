import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { TableHeadProps } from "./TableHead.type.js";

export const TableHead = React.forwardRef(function TableHead(
  props: TableHeadProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "thead",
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
}) as <C extends React.ElementType = "thead">(
  props: TableHeadProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
