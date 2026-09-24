import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { containerVariants } from "./Container.variants.js";
import type { ContainerProps } from "./Container.type.js";

/** Centered page column with max-width and padding presets. */
export const Container = React.forwardRef(function Container(
  props: ContainerProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
    className,
    classes,
    sx,
    variant = "default",
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        containerVariants({ variant }),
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
  props: ContainerProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
