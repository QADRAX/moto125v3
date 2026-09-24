import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { headingVariants, levelToTag } from "./Heading.variants.js";
import type { HeadingProps } from "./Heading.type.js";

/** Semantic page heading mapped from `level` to `h1`–`h6` typography. */
export const Heading = React.forwardRef(function Heading(
  props: HeadingProps,
  ref: React.Ref<Element>,
) {
  const {
    component,
    className,
    sx,
    level = 2,
    appearance = "default",
    mt,
    mb,
    lineClamp,
    visibility,
    children,
    ...rest
  } = props;

  const tagLevel = level ?? 2;
  const Component = component ?? levelToTag[tagLevel];

  return (
    <Component
      ref={ref as never}
      className={cn(
        headingVariants({ level: tagLevel, appearance }),
        sxToClassName({ mt, mb, lineClamp, visibility, ...sx }),
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "h2">(
  props: HeadingProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
