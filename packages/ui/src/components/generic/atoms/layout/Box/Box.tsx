import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { BoxProps } from "./Box.type.js";

/** Polymorphic layout box styled via `sx` design tokens. */
export const Box = React.forwardRef(function Box(
  props: BoxProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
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
}) as <C extends React.ElementType = "div">(
  props: BoxProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
