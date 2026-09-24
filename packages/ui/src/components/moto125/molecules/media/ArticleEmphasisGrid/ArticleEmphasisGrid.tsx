"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { EntityGrid } from "../../../../generic/molecules/layout/EntityGrid/EntityGrid.js";
import { ArticleMediaCard } from "../ArticleMediaCard/ArticleMediaCard.js";
import type { ArticleEmphasisGridProps } from "./ArticleEmphasisGrid.type.js";

/**
 * Article card grid matching moto125-ui ArticleGrid:
 * 4 columns; first two (or all) span 2 cols at lg with emphasis sizing.
 */
export function ArticleEmphasisGrid({
  articles,
  allEmphasis = false,
  className,
  sx,
}: ArticleEmphasisGridProps) {
  return (
    <EntityGrid
      columns={1}
      columnsSm={2}
      columnsLg={4}
      gap="lg"
      className={className}
      sx={{ itemsStretch: true, ...sx }}
    >
      {articles.map((article, i) => {
        const emphasis = allEmphasis || i < 2;
        return (
          <Box
            key={article.documentId ?? article.id}
            sx={{
              height: "full",
              ...(emphasis ? { colSpan: 2 as const } : {}),
            }}
          >
            <ArticleMediaCard
              article={article}
              emphasis={emphasis}
              size={emphasis ? "large" : "medium"}
            />
          </Box>
        );
      })}
    </EntityGrid>
  );
}
