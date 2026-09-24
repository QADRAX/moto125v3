import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { StackProps } from "./Stack.type.js";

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

/**
 * Flex stack for row/column layouts with gap and alignment tokens.
 * Prefer this over Box + sx flex recipes.
 */
export const Stack = React.forwardRef(function Stack(
  props: StackProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
    className,
    direction = "column",
    gap = "md",
    wrap = false,
    justify,
    align,
    grow,
    minWidthZero,
    mt,
    mb,
    pt,
    pb,
    px,
    py,
    p,
    height,
    width,
    minHeight,
    bg,
    border,
    rounded,
    shadow,
    shrink,
    aspectRatio,
    position,
    overflow,
    sx,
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
        grow && "flex-1",
        minWidthZero && "min-w-0",
        sxToClassName({
          mt,
          mb,
          pt,
          pb,
          px,
          py,
          p,
          height,
          width,
          minHeight,
          bg,
          border,
          rounded,
          shadow,
          shrink,
          aspectRatio,
          position,
          overflow,
          ...sx,
        }),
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
