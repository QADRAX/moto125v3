import { cn } from "../../../../../utils/cn.js";
import { navVariants } from "./Nav.variants.js";
import type { NavProps } from "./Nav.type.js";

/** Semantic `<nav>` landmark with optional chrome presets. */
export function Nav({
  children,
  variant = "default",
  "aria-label": ariaLabel,
}: NavProps) {
  return (
    <nav
      className={cn(navVariants({ variant }))}
      data-nav={variant}
      aria-label={ariaLabel}
    >
      {children}
    </nav>
  );
}
