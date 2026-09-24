"use client";

import * as React from "react";
import { Portal } from "../Portal/Portal.js";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { dialogVariants } from "./Dialog.variants.js";
import type { DialogProps } from "./Dialog.type.js";

/**
 * Floating dialog surface (paper). Pair with Overlay for backdrop.
 */
export function Dialog({
  component: Component = "div",
  className,
  classes,
  sx,
  placement = "topCenter",
  open = true,
  children,
  ...rest
}: DialogProps) {
  if (!open) return null;

  return (
    <Portal>
      <Component
        role="dialog"
        aria-modal="true"
        className={cn(
          dialogVariants({ placement }),
          sxToClassName(sx),
          classes?.root,
          className,
        )}
        {...rest}
      >
        {children}
      </Component>
    </Portal>
  );
}
