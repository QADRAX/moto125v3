"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import type { PortalProps } from "./Portal.type.js";

/** Client-only portal; renders nothing until mounted to avoid SSR mismatch.
 * When `disabled`, children render in place (no portal).
 */
export function Portal({ children, container, disabled = false }: PortalProps) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (disabled) return children;
  if (!mounted) return null;
  return createPortal(children, container ?? document.body);
}
