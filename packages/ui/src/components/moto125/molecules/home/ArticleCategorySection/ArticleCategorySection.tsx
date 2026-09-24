"use client";
import { useUiMessages } from "../../../../../contexts/UiProvider/UiProvider.js";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Anchor } from "../../../../generic/atoms/actions/Anchor/Anchor.js";
import { SectionHeader } from "../../../../generic/molecules/content/SectionHeader/SectionHeader.js";
import { ArticleEmphasisGrid } from "../../media/ArticleEmphasisGrid/ArticleEmphasisGrid.js";
import type { ArticleCategorySectionProps } from "./ArticleCategorySection.type.js";

/**
 * Home category block: section header + “Ver más” + emphasis article grid.
 */
export function ArticleCategorySection({
  title,
  moreHref,
  articles,
  moreLabel = "Ver más",
  className,
  sx,
}: ArticleCategorySectionProps) {
  const m = useUiMessages();
  return (
    <Box
      component="section"
      aria-label={title}
      sx={{
        mx: "auto",
        maxWidth: "full",
        px: "md",
        py: "lg",
        mb: "md",
        ...sx,
      }}
      className={className}
    >
      <SectionHeader
        action={
          <Anchor
            href={moreHref}
            sx={{
              inlineFrom: "sm",
              fontSize: "sm",
              font: "heading",
              textTransform: "uppercase",
              color: "primary",
              underline: true,
            }}
          >
            {moreLabel}
          </Anchor>
        }
      >
        {title}
      </SectionHeader>
      <ArticleEmphasisGrid articles={articles} />
    </Box>
  );
}
