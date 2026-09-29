import { cn } from "../../../../../utils/cn.js";
import { sxToClassName } from "../../../../../utils/sx.js";
import { SectionHeader } from "../SectionHeader/SectionHeader.js";
import type { SectionProps } from "./Section.type.js";
import { CATALOG_BROWSE_DOCK_HEIGHT_PX } from "../../layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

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
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(sxToClassName({ mt, mb, pt, pb }), className)}
      style={
        scrollMargin
          ? { scrollMarginBottom: CATALOG_BROWSE_DOCK_HEIGHT_PX }
          : undefined
      }
    >
      {title != null ? (
        <SectionHeader action={action}>{title}</SectionHeader>
      ) : null}
      {children}
    </section>
  );
}
