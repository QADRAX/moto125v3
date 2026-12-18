import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { CardContentProps } from "./CardContent.type.js";

/** Padded text block inside a card, optionally overlaid on media. */
export function CardContent({
  component: Component = "div",
  sx,
  overlay = false,
  p,
  grow,
  textAlign,
  children,
  ...rest
}: CardContentProps) {
  const padding = p ?? (overlay ? "md" : "sm");
  return (
    <Component
      className={cn(
        sxToClassName(
          overlay
            ? {
                position: "absolute",
                inset: "x0",
                bottom: "0",
                p: padding,
                ...sx,
              }
            : { p: padding, flex: grow, textAlign, ...sx },
        ),
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
