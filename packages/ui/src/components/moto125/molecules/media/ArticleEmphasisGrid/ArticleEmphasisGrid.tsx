"use client";

import { Box } from "../../../../generic/atoms/layout/Box/Box.js";
import { Grid } from "../../../../generic/molecules/layout/Grid/Grid.js";
import { ArticleMediaCard } from "../ArticleMediaCard/ArticleMediaCard.js";
import type { ArticleEmphasisGridProps } from "./ArticleEmphasisGrid.type.js";

/**
 * Article card grid matching moto125-ui ArticleGrid:
 * 4 columns; first two (or all) span 2 cols at lg with emphasis sizing.
 */
export function ArticleEmphasisGrid({
  articles,
  allEmphasis = false,
}: ArticleEmphasisGridProps) {
  return (
    <Grid columns={1} columnsSm={2} columnsLg={4} gap="lg" itemsStretch>
      {articles.map((article, i) => {
        const emphasis = allEmphasis || i < 2;
        return (
          <Box
            key={article.documentId ?? article.id}
            height="full"
            colSpanLg={emphasis ? 2 : 1}
          >
            <ArticleMediaCard
              article={article}
              emphasis={emphasis}
              size={emphasis ? "large" : "medium"}
            />
          </Box>
        );
      })}
    </Grid>
  );
}
