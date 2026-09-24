"use client";

import * as React from "react";
import { Portal } from "../Portal/Portal.js";
import { cn } from "../../../../utils/cn.js";
import { sxToClassName } from "../../../../utils/sx.js";
import { overlayVariants } from "./Overlay.util.js";
import type { OverlayProps } from "./Overlay.type.js";

/**
 * Full-viewport overlay (lightbox / modal scrim). Tailwind stays in the atom.
 */
export function Overlay({
  component: Component = "div",
  className,
  classes,
  sx,
  variant = "scrim",
  open = true,
  onClose,
  children,
  ...rest
}: OverlayProps) {
  if (!open) return null;

  return (
    <Portal>
      <Component
        role="presentation"
        className={cn(
          overlayVariants({ variant }),
          sxToClassName(sx),
          classes?.root,
          className,
        )}
        onClick={onClose}
        {...rest}
      >
        {children}
      </Component>
    </Portal>
  );
}
