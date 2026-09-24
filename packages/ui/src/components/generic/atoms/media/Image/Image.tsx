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
    sx,
    alt = "",
    fit,
    aspectRatio,
    fullWidth,
    boxHeight,
    boxWidth,
    boxMaxHeight,
    boxMaxWidth,
    interactive = false,
    display,
    ...rest
  } = props;

  return (
    <Component
      ref={ref as never}
      alt={alt}
      className={cn(
        imageVariants({ fit, aspectRatio, interactive }),
        fullWidth && "w-full",
        sxToClassName({
          height: boxHeight,
          width: boxWidth,
          maxHeight: boxMaxHeight,
          maxWidth: boxMaxWidth,
          display,
          ...sx,
        }),
        className,
      )}
      {...rest}
    />
  );
}) as <C extends React.ElementType = "img">(
  props: ImageProps<C> & { ref?: React.Ref<Element> },
) => React.ReactElement | null;
