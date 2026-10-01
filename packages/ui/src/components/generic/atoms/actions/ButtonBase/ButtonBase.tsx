import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { buttonBaseVariants } from "./ButtonBase.variants.js";
import type { ButtonBaseProps } from "./ButtonBase.type.js";

/** Unstyled interactive root for custom buttons and menu triggers. */
export const ButtonBase = React.forwardRef(function ButtonBase(
  props: ButtonBaseProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "button",
    sx,
    focusRing = "dark",
    disabled,
    type = "button",
    className,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      type={Component === "button" ? type : undefined}
      className={cn(
        buttonBaseVariants({ focusRing }),
        sxToClassName(sx),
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
  props: ButtonBaseProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
