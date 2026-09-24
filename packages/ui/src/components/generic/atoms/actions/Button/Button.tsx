import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { ButtonBase } from "../ButtonBase/ButtonBase.js";
import { buttonVariants } from "./Button.variants.js";
import type { ButtonProps } from "./Button.type.js";

/** Themed action button built on {@link ButtonBase}. */
export const Button = React.forwardRef(function Button(
  props: ButtonProps,
  ref: React.Ref<Element>,
) {
  const {
    className,
    classes,
    sx,
    variant,
    size,
    color,
    focusRing = "primary",
    children,
    ...rest
  } = props;

  return (
    <ButtonBase
      ref={ref as never}
      focusRing={focusRing}
      classes={classes}
      sx={sx}
      className={cn(buttonVariants({ variant, size, color }), className)}
      {...rest}
    >
      {children}
    </ButtonBase>
  );
}) as <C extends React.ElementType = "button">(
  props: ButtonProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
