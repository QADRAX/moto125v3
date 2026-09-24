import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { anchorVariants } from "./Anchor.variants.js";
import type { AnchorProps } from "./Anchor.type.js";

/** Themed text link with underline and hover/focus presets. */
export const Anchor = React.forwardRef(function Anchor(
  props: AnchorProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "a",
    className,
    classes,
    sx,
    variant = "default",
    underline = "none",
    children,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      className={cn(
        anchorVariants({ variant, underline }),
        sxToClassName(sx),
        classes?.root,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}) as <C extends React.ElementType = "a">(
  props: AnchorProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
