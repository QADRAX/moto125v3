import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import { buttonVariants } from "./Button.util.js";
import type { ButtonProps } from "./Button.type.js";

export const Button = React.forwardRef(function Button(
  props: ButtonProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "button",
    className,
    classes,
    variant,
    size,
    color,
    disabled,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(buttonVariants({ variant, size, color }), classes?.root, className)}
      disabled={Component === "button" ? disabled : undefined}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "button">(
  props: ButtonProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
