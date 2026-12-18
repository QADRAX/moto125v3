import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { stackVariants } from "./Stack.variants.js";
import type { StackProps } from "./Stack.type.js";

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
    direction = "column",
    gap = "md",
    wrap = false,
    display,
    justify,
    align,
    grow,
    minWidthZero,
    truncate,
    cursor,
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
    maxWidth,
    bg,
    border,
    rounded,
    shadow,
    shrink,
    aspectRatio,
    position,
    overflow,
    zIndex,
    scrollbarNone,
    nowrap,
    sx,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        stackVariants({
          direction,
          gap: gap as "none" | "xs" | "sm" | "md" | "lg" | "xl",
          justify,
          align,
        }),
        wrap && "flex-wrap",
        grow && "flex-1",
        minWidthZero && "min-w-0",
        sxToClassName({
          display,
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
          maxWidth,
          bg,
          border,
          rounded,
          shadow,
          shrink,
          aspectRatio,
          position,
          overflow,
          zIndex,
          cursor,
          truncate,
          scrollbarNone,
          nowrap,
          ...sx,
        }),
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "div">(
  props: StackProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
