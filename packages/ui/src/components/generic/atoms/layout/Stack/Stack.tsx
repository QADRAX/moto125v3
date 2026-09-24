import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import type { StackProps } from "./Stack.type.js";

const gapClass = {
  none: "gap-0",
  sm: "gap-2",
  md: "gap-4",
  lg: "gap-6",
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

/** Flex stack for row/column layouts with gap and alignment tokens. */
export const Stack = React.forwardRef(function Stack(
  props: StackProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
    className,
    classes,
    direction = "column",
    gap = "md",
    wrap = false,
    justify,
    align,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        "flex",
        direction === "row" ? "flex-row" : "flex-col",
        gapClass[gap],
        wrap && "flex-wrap",
        justify && justifyClass[justify],
        align && alignClass[align],
        classes?.root,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "div">(
  props: StackProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
