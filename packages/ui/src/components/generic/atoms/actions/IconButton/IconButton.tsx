import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { ButtonBase } from "../ButtonBase/ButtonBase.js";
import { iconButtonVariants } from "./IconButton.variants.js";
import type { IconButtonProps } from "./IconButton.type.js";

/** Icon-only button built on {@link ButtonBase}. */
export const IconButton = React.forwardRef(function IconButton(
  props: IconButtonProps,
  ref: React.Ref<Element>,
) {
  const {
    className,
    classes,
    sx,
    variant = "standard",
    size = "medium",
    focusRing = "dark",
    children,
    ...rest
  } = props;

  return (
    <ButtonBase
      ref={ref as never}
      focusRing={focusRing}
      classes={classes}
      sx={sx}
      className={cn(iconButtonVariants({ variant, size }), className)}
      {...rest}
    >
      {children}
    </ButtonBase>
  );
}) as <C extends React.ElementType = "button">(
  props: IconButtonProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
