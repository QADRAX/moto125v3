import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { imageVariants } from "./Image.variants.js";
import type { ImageProps } from "./Image.type.js";

/** Responsive image with object-fit and aspect-ratio helpers. */
export const Image = React.forwardRef(function Image(
  props: ImageProps,
  ref: React.Ref<Element>,
) {
  const {
    component: Component = "img",
    className,
    classes,
    sx,
    alt = "",
    fit,
    aspectRatio,
    fullWidth,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      alt={alt}
      className={cn(
        imageVariants({ fit, aspectRatio }),
        fullWidth && "w-full",
        sxToClassName(sx),
        classes?.root,
        className,
      )}
      {...rest}
    />
  );
}) as <C extends React.ElementType = "img">(
  props: ImageProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
