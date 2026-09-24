import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import { sxToClassName } from "../../../../utils/sx.js";
import { boxVariants } from "./Box.util.js";
import type { BoxProps } from "./Box.type.js";

export const Box = React.forwardRef(function Box(
  props: BoxProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
    className,
    classes,
    sx,
    variant = "plain",
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        boxVariants({ variant }),
        sxToClassName(sx),
        classes?.root,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "div">(
  props: BoxProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
