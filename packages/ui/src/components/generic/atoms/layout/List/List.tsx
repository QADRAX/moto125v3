import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { ListProps } from "./List.type.js";

const gapClass = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
  xl: "gap-8",
} as const;

const justifyClass = {
  start: "justify-start",
  center: "justify-center",
  between: "justify-between",
  end: "justify-end",
} as const;

const alignClass = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
} as const;

/** Semantic list (`ul`) — prefer over Stack/Box component="ul". */
export const List = React.forwardRef(function List(
  props: ListProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "ul",
    className,
    sx,
    gap = "sm",
    direction = "column",
    align,
    justify,
    wrap,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      role="list"
      className={cn(
        "flex list-none m-0 p-0",
        direction === "row" ? "flex-row" : "flex-col",
        wrap && "flex-wrap",
        gapClass[gap],
        align && alignClass[align],
        justify && justifyClass[justify],
        sxToClassName(sx),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "ul">(
  props: ListProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
