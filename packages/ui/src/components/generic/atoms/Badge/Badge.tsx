import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import { badgeVariants } from "./Badge.util.js";
import type { BadgeProps } from "./Badge.type.js";

export const Badge = React.forwardRef(function Badge(
  props: BadgeProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "span",
    className,
    classes,
    variant,
    color,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(badgeVariants({ variant, color }), classes?.root, className)}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "span">(
  props: BadgeProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
