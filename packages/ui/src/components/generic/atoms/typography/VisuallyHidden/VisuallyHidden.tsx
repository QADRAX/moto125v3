import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { VisuallyHiddenProps } from "./VisuallyHidden.type.js";

/** Text visible to assistive tech but clipped from the visual layout. */
export const VisuallyHidden = React.forwardRef(function VisuallyHidden(
  props: VisuallyHiddenProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "span",
    className,
    classes,
    sx,
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        sxToClassName({ visibility: "srOnly", ...sx }),
        classes?.root,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "span">(
  props: VisuallyHiddenProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
