import { Box } from "../../../atoms/layout/Box/Box.js";
import { SectionHeader } from "../SectionHeader/SectionHeader.js";
import type { SectionProps } from "./Section.type.js";
import { CATALOG_BROWSE_DOCK_HEIGHT_PX } from "../../layout/CatalogBrowseLayout/CatalogBrowseLayout.type.js";

/**
 * Page section landmark with optional SectionHeader.
 */
export function Section({
  children,
  title,
  action,
  "aria-label": ariaLabel,
  mt = "xl",
  mb,
  pt,
  pb,
  scrollMargin,
  id,
}: SectionProps) {
  return (
    <Box
      component="section"
      id={id}
      aria-label={ariaLabel}
      sx={{ mt, mb, pt, pb }}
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
    </Box>
  );
}
