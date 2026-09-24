import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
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
    classes,
    sx,
    variant,
    color,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        badgeVariants({ variant, color }),
        sxToClassName(sx),
        classes?.root,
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
