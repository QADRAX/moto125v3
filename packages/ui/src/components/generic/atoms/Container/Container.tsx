import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import { containerVariants } from "./Container.util.js";
import type { ContainerProps } from "./Container.type.js";

export const Container = React.forwardRef(function Container(
  props: ContainerProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
    className,
    classes,
    variant = "default",
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(containerVariants({ variant }), classes?.root, className)}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "div">(
  props: ContainerProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
