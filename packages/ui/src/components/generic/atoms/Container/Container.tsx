import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import type { ContainerProps } from "./Container.type.js";

export const Container = React.forwardRef(function Container(
  props: ContainerProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "div",
    className,
    classes,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        "mx-auto w-full max-w-5xl px-4 py-8",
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
