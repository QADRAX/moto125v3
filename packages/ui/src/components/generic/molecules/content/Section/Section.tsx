import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { SectionHeader } from "../SectionHeader/SectionHeader.js";
import type { SectionProps } from "./Section.type.js";

const SCROLL_MARGIN_TOP_PX = 96;

/**
 * Page section landmark with optional SectionHeader.
 * Prefer over Box component="section" + ad-hoc spacing.
 */
export function Section({
  children,
  title,
  action,
  "aria-label": ariaLabel,
  className,
  mt = "xl",
  mb,
  pt,
  pb,
  scrollMargin,
}: SectionProps) {
  return (
    <section
      aria-label={ariaLabel}
      className={cn(sxToClassName({ mt, mb, pt, pb }), className)}
      style={scrollMargin ? { scrollMarginTop: SCROLL_MARGIN_TOP_PX } : undefined}
    >
      {title != null ? (
        <SectionHeader action={action}>{title}</SectionHeader>
      ) : null}
      {children}
    </section>
  );
}
