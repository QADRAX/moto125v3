"use client";

import { Box } from "../../../atoms/layout/Box/Box.js";
import { Container } from "../../../atoms/layout/Container/Container.js";
import { Heading } from "../../../atoms/typography/Heading/Heading.js";
import type { PageFrameProps } from "./PageFrame.type.js";

/**
 * Generic page frame: optional sticky chrome + content + pagination dock.
 * Sealed organism — regions are ReactNode props (no slots).
 */
export function PageFrame({
  chrome,
  children,
  pagination,
  title,
  titleAppearance = "brand",
}: PageFrameProps) {
  return (
    <Box data-catalog-browse data-catalog-browse-placement="top">
      <Box position="relative" data-catalog-browse-sticky-scope>
        {chrome}
        <Container data-catalog-browse-content>
          {title != null ? (
            <Heading
              level={1}
              appearance={titleAppearance}
              visibility="srOnly"
              mb="none"
              data-catalog-browse-header
            >
              {title}
            </Heading>
          ) : null}
          {children != null ? <Box>{children}</Box> : null}
          {pagination}
        </Container>
      </Box>
    </Box>
  );
}
