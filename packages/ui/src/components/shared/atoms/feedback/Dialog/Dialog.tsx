"use client";

import * as React from "react";
import { Portal } from "../Portal/Portal.js";
import { useModalLayer } from "../../../../../hooks/useModalLayer.js";
import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { dialogVariants } from "./Dialog.variants.js";
import type { DialogProps } from "./Dialog.type.js";

/**
 * Modal dialog surface. Owns focus (in, trapped, restored), Escape and page
 * scroll lock. Compose its content with {@link DialogSection}; pair with
 * Overlay for the backdrop.
 */
export function Dialog({
  component: Component = "div",
  sx,
  placement = "topCenter",
  size = "lg",
  open = true,
  onClose,
  initialFocusRef,
  children,
  ...rest
}: DialogProps) {
  const [node, setNode] = React.useState<HTMLElement | null>(null);
  useModalLayer({ open, node, onClose, initialFocusRef });

  if (!open) return null;

  return (
    <Portal>
      <Component
        ref={setNode as never}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className={cn(dialogVariants({ placement, size }), sxToClassName(sx))}
        {...rest}
      >
        {children}
      </Component>
    </Portal>
  );
}
