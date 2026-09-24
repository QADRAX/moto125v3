import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import type { PageHeaderProps } from "./PageHeader.type.js";

/**
 * Semantic page header landmark with spacing tokens (no sx escape hatch).
 */
export function PageHeader({
  children,
  className,
  mt,
  mb,
  pt,
  pb,
  mx,
  maxWidth,
  width,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        sxToClassName({ mt, mb, pt, pb, mx, maxWidth, width }),
        className,
      )}
    >
      {children}
    </header>
  );
}
