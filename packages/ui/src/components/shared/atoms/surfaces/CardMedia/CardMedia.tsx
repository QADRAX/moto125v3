import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { CardMediaProps } from "./CardMedia.type.js";

/** Top media slot wrapper for images or video in a card. */
export function CardMedia({
  component: Component = "div",
  sx,
  bg,
  aspectRatio,
  width,
  minWidthZero = false,
  skeleton = true,
  children,
  ...rest
}: CardMediaProps) {
  return (
    <Component
      className={cn(
        sxToClassName({
          position: "relative",
          width: width ?? "full",
          overflow: "hidden",
          bg,
          aspectRatio,
          ...sx,
        }),
        "isolate",
        minWidthZero && "min-w-0",
        skeleton && "ui-media-skeleton",
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
