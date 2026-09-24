import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { footerVariants } from "./Footer.variants.js";
import type { FooterProps } from "./Footer.type.js";

/**
 * Semantic `<footer>` landmark with fixed chrome presets.
 * Prefer over Box component="footer" + ad-hoc Tailwind.
 */
export function Footer({
  children,
  variant = "site",
  className,
  mt,
  mb,
  pt,
  pb,
}: FooterProps) {
  return (
    <footer
      className={cn(
        footerVariants({ variant }),
        sxToClassName({ mt, mb, pt, pb }),
        className,
      )}
    >
      {children}
    </footer>
  );
}
