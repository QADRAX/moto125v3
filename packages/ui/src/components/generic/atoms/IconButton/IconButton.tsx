import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import { sxToClassName } from "../../../../utils/sx.js";
import { iconButtonVariants } from "./IconButton.variants.js";
import type { IconButtonProps } from "./IconButton.type.js";

export const IconButton = React.forwardRef(function IconButton(
  props: IconButtonProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "button",
    className,
    classes,
    sx,
    variant = "standard",
    size = "medium",
    disabled,
    type = "button",
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      type={Component === "button" ? type : undefined}
      className={cn(
        iconButtonVariants({ variant, size }),
        sxToClassName(sx),
        classes?.root,
        className,
      )}
      disabled={Component === "button" ? disabled : undefined}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "button">(
  props: IconButtonProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
