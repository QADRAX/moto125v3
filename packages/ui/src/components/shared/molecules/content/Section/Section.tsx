import { Box } from "../../../atoms/layout/Box/Box.js";
import { SectionHeader } from "../SectionHeader/SectionHeader.js";
import type { SectionProps } from "./Section.type.js";
import {
  PAGE_FRAME_CHROME_HEIGHT_PX,
  PAGE_FRAME_DOCKED_SCROLL_MARGIN_PX,
} from "../../layout/PageFrame/PageFrame.constants.js";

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
  "data-article-section": dataArticleSection,
}: SectionProps) {
  return (
    <Box
      component="section"
      id={id}
      aria-label={ariaLabel}
      data-article-section={dataArticleSection}
      sx={{ mt, mb, pt, pb }}
      style={
        scrollMargin
          ? {
              scrollMarginTop:
                scrollMargin === "dock"
                  ? PAGE_FRAME_DOCKED_SCROLL_MARGIN_PX
                  : PAGE_FRAME_CHROME_HEIGHT_PX,
            }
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
