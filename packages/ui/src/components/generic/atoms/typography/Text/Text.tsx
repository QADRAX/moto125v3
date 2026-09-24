import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { textVariants } from "./Text.variants.js";
import type { TextProps } from "./Text.type.js";

/** Body, muted, and caption text using theme font and color tokens. */
export const Text = React.forwardRef(function Text(
  props: TextProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "p",
    className,
    classes,
    sx,
    variant,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        textVariants({ variant }),
        sxToClassName(sx),
        classes?.root,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "p">(
  props: TextProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
