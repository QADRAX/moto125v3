import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import { headingVariants, levelToTag } from "./Heading.util.js";
import type { HeadingProps } from "./Heading.type.js";

export const Heading = React.forwardRef(function Heading(
  props: HeadingProps,
  ref: React.Ref<Element>,
) {
  const {
    component,
    className,
    classes,
    level = 2,
    context = "default",
    children,
    ...rest
  } = props;

  const tagLevel = level ?? 2;
  const Component = component ?? levelToTag[tagLevel];

  return (
    <Component
      ref={ref as never}
      className={cn(
        headingVariants({ level: tagLevel, context }),
        classes?.root,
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
