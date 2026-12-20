"use client";

import * as React from "react";
import { Portal } from "../Portal/Portal.js";
import { useModalPresence } from "../../../../../hooks/useModalPresence.js";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { overlayVariants } from "./Overlay.variants.js";
import type { OverlayProps } from "./Overlay.type.js";

/** Full-viewport scrim or backdrop portaled above page content. */
export function Overlay({
  component: Component = "div",
  sx,
  variant = "scrim",
  zIndex,
  open = true,
  onClose,
  children,
  ...rest
}: OverlayProps) {
  const { mounted, stateProps } = useModalPresence(open);
  if (!mounted) return null;

  return (
    <Portal>
      <Component
        role="presentation"
        className={cn(
          overlayVariants({ variant }),
          sxToClassName({ zIndex, ...sx }),
        )}
        onClick={onClose}
        {...rest}
        {...stateProps}
      >
        {children}
      </Component>
    </Portal>
  );
}
