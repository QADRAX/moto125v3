import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { textWeightVariants } from "../../typography/Text/Text.variants.js";
import { badgeVariants } from "./Badge.variants.js";
import type { BadgeProps } from "./Badge.type.js";

/** Compact label chip for status, tags, and metadata. */
export const Badge = React.forwardRef(function Badge(
  props: BadgeProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "span",
    className,
    sx,
    variant,
    color,
    mb,
    ml,
    weight,
    position,
    display,
    top,
    left,
    select,
    rounded,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        badgeVariants({ variant, color }),
        weight ? textWeightVariants({ weight }) : null,
        sxToClassName({
          mb,
          ml,
          position,
          display,
          top,
          left,
          select,
          rounded,
          ...sx,
        }),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "span">(
  props: BadgeProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
