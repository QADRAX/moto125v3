import * as React from "react";
import { cn } from "../../../../utils/cn.js";
import type { ImageProps } from "./Image.type.js";

export const Image = React.forwardRef(function Image(
  props: ImageProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "img",
    className,
    classes,
    alt = "",
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      alt={alt}
      className={cn("max-w-full h-auto", classes?.root, className)}
      {...rest}
    />
  );
}) as <C extends React.ElementType = "img">(
  props: ImageProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
