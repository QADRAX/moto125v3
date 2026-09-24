import * as React from "react";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { CardContentProps } from "./CardContent.type.js";

/** Padded text block inside a card, optionally overlaid on media. */
export function CardContent({
  component: Component = "div",
  className,
  classes,
  sx,
  overlay = false,
  children,
  ...rest
}: CardContentProps) {
  return (
    <Component
      className={cn(
        sxToClassName(
          overlay
            ? {
                position: "absolute",
                inset: "x0",
                bottom: "0",
                p: "md",
                ...sx,
              }
            : { p: "sm", ...sx },
        ),
        classes?.root,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
