import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import { anchorVariants } from "./Anchor.util.js";
import type { AnchorProps } from "./Anchor.type.js";

export const Anchor = React.forwardRef(function Anchor(
  props: AnchorProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "a",
    className,
    classes,
    variant = "default",
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(anchorVariants({ variant }), classes?.root, className)}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "a">(
  props: AnchorProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
